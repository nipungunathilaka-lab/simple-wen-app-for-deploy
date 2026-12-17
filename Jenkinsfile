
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
    }

    post {
        success {
            echo 'React application build successful!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
