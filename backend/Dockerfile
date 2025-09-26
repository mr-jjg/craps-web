# ---------- Build stage: compile the Spring Boot JAR ----------
FROM eclipse-temurin:23-jdk AS build
WORKDIR /app

# Copy wrapper + pom first (caches dependencies better)
COPY .mvn .mvn
COPY mvnw pom.xml ./

# Pre-fetch dependencies (speeds up rebuilds)
RUN ./mvnw -q -DskipTests dependency:go-offline

# Now copy source and build
COPY src src
RUN ./mvnw -q -DskipTests package

# ---------- Run stage: run the JAR on a slim JRE ----------
FROM eclipse-temurin:23-jre
WORKDIR /app

# Copy the fat jar produced by Spring Boot
COPY --from=build /app/target/*.jar app.jar

# Your app listens on 8080
EXPOSE 8080

# Start it
ENTRYPOINT ["java","-jar","/app/app.jar"]