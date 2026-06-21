# PulseFeed: Investerr Analytics Terminal

PulseFeed (branded as **INVESTERR**) is a high-performance, real-time stock and cryptocurrency market analytics terminal. Built with React and optimized for ultra-low latency visualization, the platform provides institutional-grade trading tools, backtesting suites, risk exposure analytics, and automated portfolio rebalancing.

The codebase includes a fully-integrated DevOps pipeline consisting of **Docker containerization**, **Kubernetes orchestration**, **Terraform Infrastructure-as-Code (IaC)**, and a **Jenkins CI/CD workflow**.

---

## 📖 Table of Contents
1. [Core Features & Engines](#-core-features--engines)
2. [Tech Stack](#-tech-stack)
3. [Architecture & Infrastructure](#%EF%B8%8F-architecture--infrastructure)
   - [AWS Deployment (Terraform)](#aws-deployment-terraform)
   - [Containerization (Docker)](#containerization-docker)
   - [Orchestration (Kubernetes)](#orchestration-kubernetes)
   - [CI/CD Pipeline (Jenkins)](#cicd-pipeline-jenkins)
4. [Project Directory Structure](#-project-directory-structure)
5. [Getting Started Locally](#-getting-started-locally)
6. [Deployment and Commands](#-deployment-and-commands)

---

## ⚡ Core Features & Engines

PulseFeed offers four key modules tailored for real-time market tracking and algorithm validation:

### 1. Real-Time Analytics Engine (`RealTimeEngine.jsx`)
* **Live Indices Feed**: Simulated high-frequency price updates for NDX, BTC, ETH, and VIX.
* **SVG Candlestick Charting**: Pure React-rendered SVG candlestick charts with live updates, grid overlays, and color-coded bull/bear candle wicks.
* **Order Book Simulator**: Simulated order placement console enabling buy/sell market orders with real-time logs and order IDs.

![Real-Time Analytics Console](./docs/assets/screenshot_realtime.png)

---

### 2. Algo Backtesting Suite (`AlgoEngine.jsx`)
* **Supported Strategies**:
  * **MACD Crossover**: Trend-following long/short signals.
  * **RSI Mean Reversion**: Oversold/overbought range trading.
  * **Bollinger Bands Squeeze**: Breakout entry tracking.
  * **VWAP Momentum**: Intraday deviances from volume-weighted averages.
* **Simulated Metrics**: Capital growth, Win Rate, Sharpe Ratio, and Maximum Drawdown.
* **Simulated Equity Curve**: Real-time rendering of P&L curves during historical simulation.

![Algo Backtesting Panel](./docs/assets/screenshot_algo.png)

---

### 3. Risk Exposure Console (`RiskEngine.jsx`)
* **Beta Tracking**: Displays systemic risk coefficient (Beta) and Value-at-Risk (VaR) estimations.
* **Macro Stress Testing**: Simulates portfolio performance under historical crisis scenarios (e.g., *Black Monday (-20.5%)*, *Tech Selloff (-12.4%)*, *Inflation Spike (-8.2%)*).
* **Mitigation Insights**: Real-time hedges suggested dynamically based on asset allocations.

![Risk Exposure Panel](./docs/assets/screenshot_risk.png)

---

### 4. Portfolio Rebalancer (`PortfolioEngine.jsx`)
* **Target Allocations**: Track drift between current holdings and baseline target targets across Equities, Crypto, Fixed Income, and Cash.
* **Drift Alerts**: Highlights assets exceeding acceptable drift tolerances (e.g., >3.00% drift).
* **Execute Rebalancer**: One-click asset reallocation generator with dry-run trade ticket outputs.

![Portfolio Rebalancer Panel](./docs/assets/screenshot_portfolio.png)

---

## 💻 Portal & Landing Page

### Landing Page & Login
* **Hero Banner**: High-impact terminal stats showcasing Total Assets ($8.4B), 24h Vol ($1.2B), Exchange Nodes (42 active), and Uptime (99.99%).
* **Secure Access**: Institutional portal login screen gateway.

| Landing Page | Login Screen |
| :---: | :---: |
| ![PulseFeed Landing Page](./docs/assets/screenshot_landing.png) | ![PulseFeed Login](./docs/assets/screenshot_login.png) |

---

## 🛠️ Tech Stack

* **Frontend**: React 19, Vite 8, ES6+ Javascript
* **Styling**: Vanilla CSS (Global variables, CSS Grid, custom utility tokens, custom animations)
* **DevOps & Cloud**:
  * **Infrastructure**: HashiCorp Terraform (S3, CloudFront CDN, Route53, IAM Policies)
  * **CI/CD**: Jenkins Pipelines (Groovy DSL)
  * **Containers**: Docker (Multi-stage builds)
  * **Orchestration**: Kubernetes (ReplicaSet deployments behind LoadBalancer Services)

---

## 🏗️ Architecture & Infrastructure

The application is engineered to represent a resilient, multi-region architecture serving millions of edge events.

```mermaid
graph TD
    User([User Browser]) -->|HTTPS| CF[AWS CloudFront CDN]
    CF -->|Origin Fetch| S3[AWS S3 Static Web Bucket]
    
    subgraph Local Dev / CI-CD
        Git[Git Repository] -->|Push| Jenkins[Jenkins Pipeline]
        Jenkins -->|npm run build| Artifacts[React Build Artifacts]
        Jenkins -->|docker build| DockerReg[Docker Registry / investerr]
        Jenkins -->|terraform validate| TF[Terraform Validation]
    end
    
    subgraph Production K8s
        LB[LoadBalancer Service] -->|Port 80| Pod1[investerr Pod 1]
        LB -->|Port 80| Pod2[investerr Pod 2]
        LB -->|Port 80| Pod3[investerr Pod 3]
    end
```

### AWS Deployment (Terraform)
The Terraform scripts configure a secure and globally distributed delivery network:
1. **S3 Static Website Hosting**: Hosts the React production build (`dist/` directory) with custom bucket policies enabling public-read access.
2. **CloudFront CDN**: Configures a global edge-caching layer pointing to the S3 bucket regional domain name, enforcing HTTPS/SSL redirection, and using `PriceClass_100` for cost optimization.

### Containerization (Docker)
The multi-stage `Dockerfile` optimizes production performance and container sizes:
* **Stage 1 (Build)**: Pulls `node:20-alpine`, installs dependencies using clean install `npm ci`, and builds static assets via `npm run build`.
* **Stage 2 (Run)**: Serves assets using a lightweight `nginx:stable-alpine` container, exposing port `80`.

### Orchestration (Kubernetes)
The Kubernetes manifests (`kubernetes/deployment.yaml`) manage the container orchestration:
* **Deployment**: Launches `3 replicas` of `investerr/investerr-analytics:latest` with explicit CPU/Memory request and limit settings (256Mi - 512Mi Memory, 250m - 500m CPU limits).
* **Service**: Exposes the replicas globally behind a `LoadBalancer` mapping external requests to container port `80`.

### CI/CD Pipeline (Jenkins)
The `Jenkinsfile` orchestrates automated quality checks and deployment pipelines:
1. **Checkout**: Pulls code from Git.
2. **Install**: Installs dependencies.
3. **Lint**: Runs ESLint rules (`npm run lint`).
4. **Build**: Builds production bundle.
5. **Docker Build & Tag**: Packages the app into a Docker image, tagging it with the Jenkins build number and updating `latest`.
6. **Infrastructure Check**: Initializes and validates Terraform files.
7. **Staging Deploy**: Rolls out the latest build to the staging site (`http://staging.investerr.net`).

---

## 📂 Project Directory Structure

```bash
PulseFeed/
├── docs/
│   └── assets/                # Recommended screenshot asset directory
├── k8s/                       # Target directory for cluster states
├── kubernetes/
│   └── deployment.yaml        # K8s Deployment & Service resources
├── terraform/
│   ├── main.tf                # AWS S3 and CloudFront config
│   ├── variables.tf           # Configuration parameters
│   └── outputs.tf             # Output endpoints (CDN, S3 URLs)
├── src/
│   ├── components/            # UI components (Header, Dashboard, etc.)
│   │   ├── AlgoEngine.jsx     # Backtesting Logic & UI
│   │   ├── RealTimeEngine.jsx # Live Feed & Candle Charting
│   │   ├── RiskEngine.jsx     # Portfolio Risk & Stress Tests
│   │   ├── PortfolioEngine.jsx# Target rebalancing algorithms
│   │   └── CandlestickChart.jsx# Pure SVG Candlestick rendering
│   ├── index.css              # Main Styling System & Layout
│   ├── App.jsx                # Application root and state router
│   └── main.jsx               # Entrypoint
├── Dockerfile                 # Multi-stage Docker config
├── Jenkinsfile                # CI/CD Jenkins Pipeline code
├── index.html                 # App HTML skeleton
└── package.json               # Package dependencies & npm scripts
```

---

## 🚀 Getting Started Locally

### 1. Prerequisites
Make sure you have Node.js (v18 or v20 recommended) and `npm` installed.

### 2. Installation
Clone the repository and run dependency installation:
```bash
npm install
```

### 3. Run Development Server
Fire up the Vite local server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build and Preview Production
```bash
npm run build
npm run preview
```

---

## 🚀 Deployment and Commands

### Docker Execution
To run PulseFeed inside a local container:
```bash
# Build the Docker image
docker build -t investerr-analytics:local .

# Run the container mapping port 80 to localhost:8080
docker run -d -p 8080:80 investerr-analytics:local
```

### Terraform Provisioning
Deploy resources to AWS:
```bash
cd terraform
terraform init
terraform plan
terraform apply -auto-approve
```

### Kubernetes Orchestration
Apply files to your active `kubectl` context:
```bash
kubectl apply -f kubernetes/deployment.yaml

# Check running pods
kubectl get pods -l app=investerr

# Retrieve external LoadBalancer IP
kubectl get service investerr-service
```
