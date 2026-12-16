FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app
COPY server/StudiGeofisika.java server/
COPY docs ./docs
RUN javac -d server server/StudiGeofisika.java
EXPOSE 8080
CMD ["java", "-cp", "server", "StudiGeofisika"]
