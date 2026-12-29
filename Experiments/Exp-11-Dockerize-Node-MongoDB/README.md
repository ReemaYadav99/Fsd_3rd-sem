# Value-Added Experiment 11: Dockerize Node.js + MongoDB App

## Objective
Write a `Dockerfile` and `docker-compose.yml` to containerize the Express + MongoDB Student REST API (`Exp-09`) and run it locally.

## Build & Run
```bash
# Using Docker Compose (recommended)
docker compose up --build

# Or build standalone image from Exp-09
docker build -f Dockerfile -t fsd-student-api ../Exp-09-Express-MongoDB-REST-API
docker run -p 5000:5000 -e MONGO_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
```
