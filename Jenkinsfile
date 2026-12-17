
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Getting source code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies'
                sh 'npm ci'
            }
        }

        stage('Build React App') {
            steps {
                echo 'Building React application'
                sh 'npm run build'
            }
        }

        stage('Deploy to Nginx') {
            steps {
                echo 'Deploying React application to Nginx'
                sh 'rsync -av --delete dist/ /var/www/simple-wen-app-for-deploy/'
            }
        }
    }

    post {
        success {
            echo 'React application deployed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
