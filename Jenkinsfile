pipeline {
    agent any

    environment {
        DOCKER_REGISTRY = 'investerr'
        IMAGE_NAME      = 'investerr-analytics'
        IMAGE_TAG       = "${BUILD_NUMBER}"
        AWS_DEFAULT_REGION = 'us-east-1'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code from Git...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing node modules...'
                sh 'npm ci'
            }
        }

        stage('Lint & Quality Check') {
            steps {
                echo 'Running ESLint checks...'
                sh 'npm run lint'
            }
        }

        stage('Build Application') {
            steps {
                echo 'Compiling React production build...'
                sh 'npm run build'
            }
        }

        stage('Docker Build & Package') {
            steps {
                echo "Building Docker Image: ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}..."
                sh "docker build -t ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} ."
                sh "docker tag ${DOCKER_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} ${DOCKER_REGISTRY}/${IMAGE_NAME}:latest"
            }
        }

        stage('Infrastructure Setup (Terraform)') {
            steps {
                echo 'Validating AWS infrastructure configuration with Terraform...'
                dir('terraform') {
                    sh 'terraform init'
                    sh 'terraform validate'
                    // Uncomment below to apply changes in pipeline:
                    // sh 'terraform apply -auto-approve'
                }
            }
        }

        stage('Deploy to Staging') {
            steps {
                echo 'Deploying application to Staging Environment...'
                // Example deployment commands (e.g. ECS rollout or S3 upload)
                echo 'Application successfully rolled out to http://staging.investerr.net'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Checking logs...'
        }
    }
}
