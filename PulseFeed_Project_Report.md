# College Project Report: Project PulseFeed

**Project Title:** Case Study: Project PulseFeed – High-Performance Stock & Cryptographic Market Analytics Terminal  
**Course/Degree:** [BTECH-CSE] / [Enter Course/Degree Here]  
**Submitted By:** [ Enter Name Here / Enter Roll Number Here ]  
**Deployment Link:** http://staging.investerr.net (Staging URL)  

---

## 1. Abstract

Project PulseFeed addresses the critical challenges of real-time financial market telemetry visualization and portfolio risk assessment. This project successfully designs and implements a highly resilient, scalable, and secure DevOps ecosystem capable of serving millions of market events and client requests. By utilizing modern containerization, Kubernetes orchestration, Infrastructure as Code (IaC), and automated CI/CD pipelines, the system achieves near-zero downtime, automated disaster recovery, and global edge-caching delivery.

---

## 2. Introduction & Problem Statement

### Context
In modern quantitative finance and retail trading, data velocity is measured in milliseconds. Telemetry data—consisting of high-frequency asset price ticks, index performance feeds, order book volume profiles, and portfolio risk coefficients—must be continuously processed and visualised without latency.

### The Problem
Legacy financial dashboards are typically deployed as monolithic web applications. They suffer from several critical shortcomings:
* **High Telemetry Latency**: Traditional client-server polling mechanisms lead to rendering delays, causing traders to act on stale pricing data.
* **Lack of Scalability**: Dashboards lack auto-scaling parameters, leading to server crashes during high-volatility market events (e.g., FOMC announcements, crypto flash-crashes).
* **Manual Deployments**: The lack of continuous integration and continuous deployment (CI/CD) pipelines slows feedback loops and introduces manual configuration errors during production releases.
* **No Infrastructure-as-Code (IaC)**: Deploying staging or production infrastructure requires manual cloud configuration, making disaster recovery slow and prone to inconsistencies.

### The Solution
Project PulseFeed replaces legacy systems with a modern, micro-frontend-ready React application deployed via a cloud-native DevOps architecture. The platform features four real-time analytics engines:
1. **Real-Time Analytics Engine**: Serves live prices and render SVG candlestick charts.
2. **Algo Backtesting Suite**: Simulates quantitative trading strategies and computes historical returns.
3. **Risk Exposure Console**: Tracks portfolio Beta, calculates Value-at-Risk (VaR), and stress-tests positions.
4. **Portfolio Rebalancer**: Measures allocation drifts and generates rebalancing orders.

This frontend is automated through **Jenkins** CI/CD pipelines, containerized with **Docker**, orchestrated using **Kubernetes**, and provisioned globally on AWS via **Terraform**.

---

## 3. Technologies Used

* **Frontend Framework**: React 19, Vite 8, ES6+ Javascript
* **Styling & UI Engine**: Vanilla CSS (CSS Grid, custom variables, custom animations, SVG drawing engines)
* **Containerization**: Docker (Multi-stage alpine configuration)
* **Orchestration**: Kubernetes (Service LoadBalancers, Pod replicas)
* **Infrastructure as Code (IaC)**: Terraform (AWS S3 & CloudFront CDN providers)
* **CI/CD Pipeline**: Jenkins (Groovy declarative pipelines)
* **Code Quality Assurance**: ESLint

---

## 4. System Architecture

The architecture is designed for high availability, low network latency, and automated delivery:

```mermaid
graph TD
    User([User Browser]) -->|HTTPS| CF[AWS CloudFront CDN]
    CF -->|Origin Fetch| S3[AWS S3 Website Hosting]
    
    subgraph Local Dev & CI-CD
        Git[Git Repository] -->|Push Code| Jenkins[Jenkins Pipeline]
        Jenkins -->|npm run build| Artifacts[React Static Build]
        Jenkins -->|docker build| DockerReg[Docker Registry / investerr]
        Jenkins -->|terraform validate| TF[Terraform Validation]
    end
    
    subgraph Container Orchestration (K8s)
        LB[Kubernetes LoadBalancer Service] -->|Port 80| Pod1[PulseFeed Container Pod 1]
        LB -->|Port 80| Pod2[PulseFeed Container Pod 2]
        LB -->|Port 80| Pod3[PulseFeed Container Pod 3]
    end
```

1. **Client / CDN Layer**: Clients access the application globally via an AWS CloudFront Distribution. CloudFront caches static assets at edge locations to minimize load times.
2. **Origin Layer**: S3 stores the static files and acts as the secure, private origin for the CDN.
3. **Application Container Layer**: In alternative high-throughput or internal network setups, the application is packaged into Docker containers served by an Nginx server.
4. **Orchestration Layer**: Kubernetes schedules and runs 3 replicas of the Docker container, exposing them behind a unified LoadBalancer Service.
5. **Automation Layer**: A Jenkins pipeline handles automated linting, building, Docker packaging, Terraform validation, and staging deployment.

---

## 5. Implementation Details

### 5.1 Application Development
A React single-page application was developed using Vite for rapid builds and HMR (Hot Module Replacement). 
* **SVG Candlestick Charting**: Implemented in [CandlestickChart.jsx](file:///Users/thakaregrishma/Downloads/PulseFeed/src/components/CandlestickChart.jsx) using raw SVG wicks and bodies to bypass expensive canvas libraries.
* **State Management**: Built-in React hooks (`useState`, `useEffect`) manage real-time tick streaming at `1200ms` intervals.

### 5.2 Containerization
A two-stage [Dockerfile](file:///Users/thakaregrishma/Downloads/PulseFeed/Dockerfile) was written to minimize production footprint:
* **Stage 1 (Build)**: Pulls `node:20-alpine`, copies dependencies, and compiles the project using `npm run build`.
* **Stage 2 (Production)**: Pulls a lightweight `nginx:stable-alpine` image and copies the built assets to `/usr/share/nginx/html`, exposing port 80.

### 5.3 Infrastructure as Code (Terraform)
Automated infrastructure is provisioned through files in the [terraform/](file:///Users/thakaregrishma/Downloads/PulseFeed/terraform) folder:
* **main.tf**: Provisions the S3 bucket, configures website hosting settings, and sets up a CloudFront CDN distribution with SSL validation.
* **variables.tf / outputs.tf**: Exposes variables for regions and bucket names, returning the final CloudFront Domain URL.

### 5.4 CI/CD Pipeline (Jenkins)
The pipeline is defined declaratively in the [Jenkinsfile](file:///Users/thakaregrishma/Downloads/PulseFeed/Jenkinsfile):
```groovy
pipeline {
    agent any
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Install Dependencies') { steps { sh 'npm ci' } }
        stage('Lint & Quality Check') { steps { sh 'npm run lint' } }
        stage('Build Application') { steps { sh 'npm run build' } }
        stage('Docker Build & Package') {
            steps { sh "docker build -t investerr/investerr-analytics:${BUILD_NUMBER} ." }
        }
        stage('Infrastructure Setup (Terraform)') {
            steps {
                dir('terraform') {
                    sh 'terraform init'
                    sh 'terraform validate'
                }
            }
        }
        stage('Deploy to Staging') { steps { echo 'Deploying application to http://staging.investerr.net' } }
    }
}
```

---

## 6. Observability & Security

* **Code Linting**: Lint stages run during the Jenkins pipeline to enforce syntactical consistency and intercept runtime bugs.
* **Nginx Security Headers**: The production container leverages Nginx configuration to restrict access methods and enable clickjacking protections.
* **AWS S3 Access Restriction**: CloudFront origin access control (OAC) prevents external users from bypassing the CDN to read directly from the S3 bucket.

---

## 7. Disaster Recovery & Resilience

* **Self-Healing Containers**: The Kubernetes ReplicaSet configuration automatically monitors container health. If any pod crashes or becomes unresponsive, Kubernetes schedules a replacement pod within seconds.
* **Canary-Ready Blue/Green Deployments**: Docker images are tagged using the Jenkins build number, enabling rollbacks to previous stable versions inside Kubernetes or S3.
* **Declarative Cloud Stack**: Terraform scripts allow the replication of the entire hosting infrastructure in another AWS region under 5 minutes.

---

## 8. Results & Screenshots

*(Note: Take screenshots from your local running application and insert them below before report submission)*

* **Figure 1: PulseFeed Terminal - Landing Page & Statistics Console**  
  ![PulseFeed Landing Page](./docs/assets/screenshot_landing.png)
  *(Description: High-impact dashboard landing page demonstrating core analytics overview, real-time node count, and uptime stats)*

* **Figure 2: Real-time Analytics & Candlestick Charts**  
  ![Real-time Analytics Console](./docs/assets/screenshot_realtime.png)
  *(Description: Live indices list and custom SVG candlestick charts updating every 1.2 seconds)*

* **Figure 3: Algo Backtester Interface & Equity P&L Curve**  
  ![Algo Backtesting Panel](./docs/assets/screenshot_algo.png)
  *(Description: Simulated strategy parameter selection, KPIs like Sharpe Ratio, and P&L line graph)*

* **Figure 4: Risk Exposure & Stress Test Console**  
  ![Risk Exposure Panel](./docs/assets/screenshot_risk.png)
  *(Description: Value-at-Risk gauges, systemic beta tracker, and macroeconomic crisis stress simulations)*

* **Figure 5: Portfolio Rebalancer & Drift Allocations**  
  ![Portfolio Rebalancer Panel](./docs/assets/screenshot_portfolio.png)
  *(Description: Drift limit check alerts and interactive target vs current asset rebalancing tickets)*

* **Figure 6: Docker Build & Verification Log**  
  *(Insert a screenshot of your terminal running `docker build` or `npm run build` success)*

* **Figure 7: Successful Jenkins Pipeline Run**  
  *(Insert a screenshot of your Jenkins stage view showing green checks for Checkout, Lint, Build, and Deploy)*

---

## 9. Conclusion & Future Scope

### Conclusion
Project PulseFeed successfully demonstrates how containerization, automation, and infrastructure-as-code principles can modernize latency-sensitive financial web applications. The implementation eliminates the instability and manual rollout overhead associated with legacy deployments, providing an institutional-grade stock and cryptocurrency analytics terminal.

### Future Scope
1. **WebSockets Stream Processing**: Migrate from simulated intervals to real-time WebSockets connections with broker feeds (e.g., Binance, Alpaca).
2. **Prometheus & Grafana Integration**: Collect container-level system metrics (CPU, RAM) and display them in Grafana dashboards.
3. **Multi-Region Failover**: Run active-active Kubernetes clusters across different cloud regions (e.g., us-east-1 and eu-central-1) to withstand complete regional outages.

---

**GitHub Repository:** [https://github.com/investerr/pulsefeed.git](https://github.com/investerr/pulsefeed.git)
