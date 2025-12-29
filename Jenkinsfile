pipeline {
    agent any

    tools {
        nodejs 'Node-18'
    }

    stages {

        stage('Checkout Frontend Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/omkar232001/app1-frontend.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build Angular App') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Archive Dist') {
            steps {
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }
    }
}
