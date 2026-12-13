pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t jenkins-docker-cicd:latest .'
            }
        }

        stage('Test') {
            steps {
                echo 'Running application tests...'
                sh 'docker run --rm jenkins-docker-cicd:latest node --test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                sh 'docker stop jenkins-app || true'
                sh 'docker rm jenkins-app || true'
                sh 'docker run -d --name jenkins-app -p 3001:3000 jenkins-docker-cicd:latest'
            }
        }
    }
}
