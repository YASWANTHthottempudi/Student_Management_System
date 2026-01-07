#!/bin/bash
# Script to run the Spring Boot application using Maven wrapper

cd "$(dirname "$0")"
./mvnw spring-boot:run

