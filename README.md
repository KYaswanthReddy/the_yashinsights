# Portfolio — System Design Architecture

> Building a next-generation personal portfolio engineered with robust system design architecture principles.

## 🚀 Overview

Welcome to my portfolio repository! This project is being architected and built from the ground up using **System Design Architecture** principles to demonstrate enterprise-grade engineering, modularity, high performance, and scalability.

## 🏗️ Architecture & Core Principles

- **Modular & Decoupled Architecture**: Structured with clean boundaries and separation of concerns for UI, business logic, and data layers.
- **Scalability & Extensibility**: Built with scalable design patterns ready to support dynamic microservices, APIs, and integrations.
- **Performance & Optimization**: Engineered for low latency, optimized caching, efficient bundle delivery, and smooth responsiveness.
- **Clean Architecture & Best Practices**: Emphasizing high cohesion, loose coupling, testability, and clean code standards.

## 🛠️ Project Status

> 🚧 **In Active Development**: Architecting core modules, state management, and interactive portfolio components.

---

### Author
**K. Yaswanth Reddy**  
- GitHub: [@KYaswanthReddy](https://github.com/KYaswanthReddy)


## 📚 Architecture Documentation Index

- [System Overview](docs/architecture/system-overview.md)
- [Component Hierarchy](docs/architecture/component-hierarchy.md)
- [Data Flow & State Management](docs/architecture/data-flow.md)
- [API Contracts](docs/api/contracts.md)
- [Caching & Performance Strategy](docs/architecture/caching-and-performance.md)
- [Security Guidelines](docs/architecture/security.md)
- [Deployment & Infrastructure](docs/deployment/infrastructure.md)

## 🌐 Run the Portfolio Website Locally

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Verification & Interactive Features

- **Capacity Estimator**: Live QPS, bandwidth, and p95 latency calculator (`web/js/estimator.js`).
- **Quick Command Palette**: Press `Ctrl/Cmd + K` (or click `⌘K`) to filter and jump across sections.
- **Run Checks & Tests**:
  ```bash
  npm run check
  npm run test:web
  ```
