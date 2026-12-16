import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * Studi Geofisika - server web Java.
 *
 * Menyajikan laboratorium virtual (folder web/) dan menyimpan data
 * percobaan mahasiswa sebagai berkas CSV di folder data/.
 * Hanya memakai pustaka bawaan JDK, tanpa dependensi tambahan.
 *
 * Jalankan dari folder utama proyek:
 *            java server/StudiGeofisika.java        (port 8080)
 *            java server/StudiGeofisika.java 9000   (port lain)
 */
public class StudiGeofisika {

    static final Path WEB = Paths.get("docs").toAbsolutePath().normalize();
    static final Path DATA = Paths.get("data").toAbsolutePath().normalize();
    static final int MAKS_UNGGAH = 5 * 1024 * 1024; // 5 MB
    static final DateTimeFormatter WAKTU = DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss");

    static final Map<String, String> TIPE = Map.of(
            "html", "text/html; charset=utf-8",
            "js", "application/javascript; charset=utf-8",
            "css", "text/css; charset=utf-8",
            "json", "application/json; charset=utf-8",
            "csv", "text/csv; charset=utf-8",
            "png", "image/png",
            "svg", "image/svg+xml",
            "ico", "image/x-icon");

    public static void main(String[] args) throws IOException {
        String env = System.getenv("PORT");
        int port = Integer.parseInt(env != null ? env : (args.length > 0 ? args[0] : "8080"));
        Files.createDirectories(DATA);

        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/api/status", ex -> kirim(ex, 200, TIPE.get("json"),
                "{\"server\":\"java\",\"versi\":\"1.0\",\"java\":\"" + System.getProperty("java.version") + "\"}"));
        server.createContext("/api/simpan", StudiGeofisika::simpan);
        server.createContext("/data/", StudiGeofisika::data);
        server.createContext("/", StudiGeofisika::statis);
        server.setExecutor(Executors.newFixedThreadPool(8));
        server.start();

        System.out.println("Studi Geofisika berjalan di http://localhost:" + port);
        System.out.println("Data percobaan disimpan di " + DATA);
    }

    /** POST /api/simpan?metode=gravitasi  (isi: teks CSV) */
    static void simpan(HttpExchange ex) throws IOException {
        if (!"POST".equals(ex.getRequestMethod())) {
            kirim(ex, 405, TIPE.get("json"), "{\"galat\":\"gunakan POST\"}");
            return;
        }
        String metode = param(ex, "metode").replaceAll("[^a-z0-9-]", "");
        if (metode.isEmpty() || metode.length() > 30) metode = "percobaan";

        byte[] isi;
        try (InputStream in = ex.getRequestBody()) {
            isi = in.readNBytes(MAKS_UNGGAH + 1);
        }
        if (isi.length == 0 || isi.length > MAKS_UNGGAH) {
            kirim(ex, 400, TIPE.get("json"), "{\"galat\":\"data kosong atau terlalu besar\"}");
            return;
        }

        String dasar = metode + "-" + LocalDateTime.now().format(WAKTU);
        Path tujuan = DATA.resolve(dasar + ".csv");
        for (int i = 2; Files.exists(tujuan); i++) tujuan = DATA.resolve(dasar + "-" + i + ".csv");
        Files.write(tujuan, isi);

        System.out.println("Disimpan: " + tujuan.getFileName());
        kirim(ex, 200, TIPE.get("json"), "{\"file\":\"" + tujuan.getFileName() + "\"}");
    }

    /** GET /data/ = daftar berkas, GET /data/nama.csv = unduh berkas */
    static void data(HttpExchange ex) throws IOException {
        String nama = ex.getRequestURI().getPath().substring("/data/".length());
        if (nama.isEmpty()) {
            List<Path> berkas;
            try (Stream<Path> s = Files.list(DATA)) {
                berkas = s.filter(p -> p.toString().endsWith(".csv"))
                        .sorted(Comparator.comparing(Path::getFileName).reversed())
                        .collect(Collectors.toList());
            }
            StringBuilder h = new StringBuilder("<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"utf-8\">"
                    + "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Data percobaan</title>"
                    + "<style>body{font:17px/1.5 system-ui,sans-serif;max-width:760px;margin:32px auto;padding:0 16px}"
                    + "a{display:block;padding:10px 0;border-bottom:1px solid #ddd}</style></head><body>"
                    + "<h1>Data percobaan tersimpan</h1><p><a href=\"/\">Kembali ke Studi Geofisika</a></p>");
            if (berkas.isEmpty()) h.append("<p>Belum ada data.</p>");
            for (Path p : berkas) {
                String n = p.getFileName().toString();
                h.append("<a href=\"/data/").append(n).append("\">").append(n)
                        .append(" (").append(Files.size(p)).append(" bita)</a>");
            }
            kirim(ex, 200, TIPE.get("html"), h.append("</body></html>").toString());
            return;
        }
        if (!nama.matches("[A-Za-z0-9._-]+\\.csv")) {
            kirim(ex, 404, TIPE.get("html"), "Tidak ditemukan");
            return;
        }
        Path p = DATA.resolve(nama).normalize();
        if (!p.startsWith(DATA) || !Files.exists(p)) {
            kirim(ex, 404, TIPE.get("html"), "Tidak ditemukan");
            return;
        }
        ex.getResponseHeaders().set("Content-Disposition", "attachment; filename=\"" + nama + "\"");
        kirim(ex, 200, TIPE.get("csv"), Files.readAllBytes(p));
    }

    /** Berkas statis dari folder web/ */
    static void statis(HttpExchange ex) throws IOException {
        String jalur = URLDecoder.decode(ex.getRequestURI().getPath(), StandardCharsets.UTF_8);
        if (jalur.endsWith("/")) jalur += "index.html";
        Path p = WEB.resolve(jalur.substring(1)).normalize();
        if (!p.startsWith(WEB) || !Files.isRegularFile(p)) {
            kirim(ex, 404, TIPE.get("html"), "Halaman tidak ditemukan");
            return;
        }
        String n = p.getFileName().toString();
        String ext = n.contains(".") ? n.substring(n.lastIndexOf('.') + 1).toLowerCase() : "";
        kirim(ex, 200, TIPE.getOrDefault(ext, "application/octet-stream"), Files.readAllBytes(p));
    }

    static String param(HttpExchange ex, String kunci) {
        String q = ex.getRequestURI().getRawQuery();
        if (q == null) return "";
        for (String bagian : q.split("&")) {
            String[] kv = bagian.split("=", 2);
            if (kv[0].equals(kunci) && kv.length == 2) return URLDecoder.decode(kv[1], StandardCharsets.UTF_8);
        }
        return "";
    }

    static void kirim(HttpExchange ex, int kode, String tipe, String isi) throws IOException {
        kirim(ex, kode, tipe, isi.getBytes(StandardCharsets.UTF_8));
    }

    static void kirim(HttpExchange ex, int kode, String tipe, byte[] isi) throws IOException {
        ex.getResponseHeaders().set("Content-Type", tipe);
        ex.getResponseHeaders().set("Cache-Control", "no-cache");
        ex.sendResponseHeaders(kode, isi.length);
        try (OutputStream o = ex.getResponseBody()) {
            o.write(isi);
        }
    }
}
