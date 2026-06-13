# SEO Audit Tool

A full-stack Technical SEO Audit application built as part of a take-home assignment. The application allows users to submit a website URL, perform automated SEO analysis, and visualize audit results through an interactive dashboard.

---

## Features

### Backend Features

* Crawl website homepage and navigation links
* Analyze pages for technical SEO issues
* Store audit results in MongoDB
* RESTful APIs for creating and retrieving audits
* Dockerized backend service

### Frontend Features

* Submit URLs for SEO audits
* View audit summary dashboard
* Expandable page-level SEO details
* Severity badges for identified issues
* Loading, error, and empty states
* Responsive user interface

---

## SEO Checks Implemented

The application currently analyzes pages for:

* Missing Title Tags
* Invalid Title Length
* Missing Meta Descriptions
* Invalid Meta Description Length
* Multiple or Missing H1 Tags
* Missing Canonical Tags
* Noindex Pages
* Non-200 HTTP Status Codes
* Page Size Analysis
* Internal Link Count

---

## Technology Stack

### Frontend

* React
* Vite
* React Router DOM
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Axios
* Cheerio

### Infrastructure

* Docker
* Docker Compose

---

## Architecture Overview

```text
User
  ↓

Frontend (React + Vite)
  ↓

REST API (Express)
  ↓

SEO Audit Services
├── Website Crawler
└── SEO Analyzer
  ↓

MongoDB
```

---

## Project Structure

```text
seo-audit-fullstack/

├── frontend/
│
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── Dockerfile
│   └── README.md
│
├── backend/
│
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── Dockerfile
│   └── README.md
│
├── docker-compose.yml
└── README.md
```

---

## API Endpoints

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

---

### Start Audit

```http
POST /api/audit
```

Request:

```json
{
  "url": "https://example.com"
}
```

Response:

```json
{
  "audit_id": "6873a1bc2d6b2f1b84ef1234"
}
```

---

### Get Audit Result

```http
GET /api/audit/:auditId
```

Response:

```json
{
  "summary": {},
  "pages": []
}
```

---

## Running the Application Locally

### Prerequisites

* Node.js 20+
* Docker Desktop
* npm

---

### Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure environment variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/seo-audit
```

Start MongoDB:

```bash
docker run -d --name mongo -p 27017:27017 mongo:7
```

Run backend:

```bash
npm run dev
```

Backend available at:

```text
http://localhost:5000
```

---

### Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Frontend available at:

```text
http://localhost:5173
```

---

## Running with Docker Compose

Start all services:

```bash
docker compose up --build
```

Services:

| Service      | URL                          |
| ------------ | ---------------------------- |
| Frontend     | http://localhost:5173        |
| Backend      | http://localhost:5000        |
| Health Check | http://localhost:5000/health |

Stop services:

```bash
docker compose down
```

Remove volumes:

```bash
docker compose down -v
```

---

## Design Decisions

### Why React?

* Component-based architecture
* Efficient UI updates
* Large ecosystem support

### Why Express?

* Lightweight framework
* Fast API development
* Middleware flexibility

### Why MongoDB?

* Flexible document structure
* Suitable for nested audit results
* Rapid development

### Why Axios + Cheerio?

* Lightweight HTML fetching and parsing
* Efficient extraction of SEO-related elements
* Simpler than browser automation tools

### Why Docker?

* Consistent development environments
* Easy project setup
* Simplified deployment

---

## Assumptions

* Only same-domain URLs are crawled.
* Crawl depth is limited to navigation links.
* JavaScript-rendered websites are not fully supported.
* Audits are processed synchronously.

---

## Future Improvements

### Backend

* Background processing using BullMQ and Redis
* Browser-based crawling with Playwright
* Request validation using Zod
* Rate limiting
* Caching layer using Redis
* Unit and integration tests

### Frontend

* Search and filtering in results table
* Sorting capabilities
* Skeleton loaders
* Toast notifications
* Improved accessibility support
* Automated testing using Vitest

### Infrastructure

* Multi-stage Docker builds
* Nginx for frontend serving
* CI/CD pipelines with GitHub Actions
* Kubernetes deployment

---

## Author

Barun Tiwari

