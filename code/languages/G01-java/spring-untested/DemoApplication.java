// UNTESTED here: Spring Boot needs its libraries from Maven Central, which this build
// environment was not allowed to download. Create a project at start.spring.io with the
// "Spring Web" dependency, put these two files in src/main/java/com/example/demo/, and run
// ./mvnw spring-boot:run  (or ./gradlew bootRun).
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication          // turns on auto-configuration and component scanning
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);   // starts an embedded Tomcat on port 8080
    }
}
