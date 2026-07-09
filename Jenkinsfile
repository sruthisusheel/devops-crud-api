pipeline {
    agent any

    environment {
        IMAGE_NAME = "crud-api"
        CONTAINER_NAME = "crud-api-container"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    export DOCKER_BUILDKIT=0
                    docker build --no-cache -t $IMAGE_NAME .
                '''
            }
        }

        stage('Stop Existing Container') {
            steps {
                sh '''
                    docker stop $CONTAINER_NAME || true
                    docker rm $CONTAINER_NAME || true
                '''
            }
        }

        stage('Run Docker Container') {
            steps {
                sh '''
                    docker run -d \
                      --name $CONTAINER_NAME \
                      -p 3000:3000 \
                      --env-file /var/lib/jenkins/.crud-api.env \
                      $IMAGE_NAME
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    sleep 10
                    curl http://localhost:3000/health
                '''
            }
        }
    }

    post {
        success {
            echo "✅ CRUD API deployed successfully!"
        }

        failure {
            echo "❌ CRUD API deployment failed!"
        }

        always {
            sh '''
                echo "===== Running Containers ====="
                docker ps -a
            '''
        }
    }
}
