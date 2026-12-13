# jenkins-docker-cicd

# Jenkins Docker CI/CD Pipeline

## Project Overview
This project demonstrates a simple CI/CD pipeline using Jenkins and Docker. It automatically builds, tests, and deploys a Node.js application.

## Tools & Technologies
- Jenkins
- Docker
- Git & GitHub
- Node.js
- Linux (Ubuntu)

## Pipeline Stages

1. **Build:** Builds a Docker image of the Node.js application.
2. **Test:** Runs basic application tests using Node.js test runner.
3. **Deploy:** Deploys the application inside a Docker container.

## Application Details
- Application: Node.js HTTP server
- Container Name: `jenkins-app`
- Application Port: `3000`
- EC2 Host Port: `3001`

## How It Works
1. Code is stored in GitHub.
2. Jenkins checks the repository using Poll SCM.
3. Jenkins executes the Jenkinsfile.
4. Docker builds the application image.
5. Tests are executed.
6. The application is deployed in a Docker container.

## Test the Application

Run the following command on the EC2 instance:

```bash
curl http://localhost:3001
```

Expected output:

```text
Hello! Jenkins CI/CD Docker deployment is working!
```

## Author
Mubeen Arafath
