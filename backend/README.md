# SEO Audit Tool – Backend

## Overview

This project is a Technical SEO Audit Tool built as part of the Full Stack Developer take-home assignment. The application allows users to:

1. Enter a website URL
2. Crawl the website homepage and navigation links
3. Perform technical SEO checks on each page
4. Store audit results in MongoDB
5. Retrieve and explore audit reports through APIs

---

## Tech Stack

### Backend

* **Node.js**
* **Express.js**
* **MongoDB**
* **Mongoose**
* **Axios**
* **Cheerio**
* **Docker**

---

## Why These Technologies?

### Node.js + Express

* Lightweight and fast for building REST APIs
* Excellent ecosystem support
* Non-blocking I/O is suitable for making multiple HTTP requests while crawling pages
* Simple middleware architecture

### MongoDB + Mongoose

* Flexible document structure for storing SEO audit results
* Easy to store nested page metrics and issue lists
* Fast development cycle without complex relational schemas

Example structure:

```javascript
{
  url: "...",
  summary: {...},
  pages: [...]
}
```

### Axios

Used for:

* Fetching webpage HTML
* Checking HTTP status codes
* Handling redirects and request failures

### Cheerio

Used for:

* Parsing HTML documents
* Extracting SEO-related elements such as:

  * Title tags
  * Meta descriptions
  * H1 tags
  * Canonical tags
  * Navigation links

Cheerio provides jQuery-like syntax and is lightweight compared to browser automation tools.

### Docker

Used to ensure:

* Consistent development environment
* Easy project setup
* Reproducible builds

Running the entire application requires only:

```bash
docker compose up
```

---

## Architecture

```
Client
   ↓
POST /audit
   ↓
Audit Controller
   ↓
Crawler Service
   ↓
SEO Service
   ↓
MongoDB
   ↓
GET /audit/:auditId
   ↓
Client
```

---

## Project Structure

```
backend/

├── src/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── auditController.js
│
├── services/
│   ├── crawlerService.js
│   └── seoService.js
│
├── models/
│   └── Audit.js
│
├── routes/
│   └── auditRoutes.js
│
├── app.js
└── server.js
```

---

## API Flow

### 1. Start Audit

### POST `/api/audit`

Request:

```json
{
  "url": "https://example.com"
}
```

Flow:

1. Validate URL input
2. Call `crawlWebsite()`
3. Extract navigation links
4. Deduplicate URLs
5. Analyze each page using `analyzePage()`
6. Generate summary statistics
7. Store audit results in MongoDB
8. Return `audit_id`

Response:

```json
{
  "audit_id": "6873a1bc2d6b2f1b84ef1234"
}
```

---

### 2. Fetch Audit Result

### GET `/api/audit/:auditId`

Flow:

1. Receive audit ID
2. Query MongoDB
3. Return full audit report

Response:

```json
{
  "url": "https://example.com",
  "summary": {...},
  "pages": [...]
}
```

---

## Crawler Flow

The crawler performs:

### Homepage Crawl

Starting point:

```
https://example.com
```

### Navigation Detection

Extract links from:

```html
<nav>
    <a href="/about">About</a>
    <a href="/pricing">Pricing</a>
</nav>
```

### URL Normalization

Converts:

```
/about
```

into:

```
https://example.com/about
```

### Same-Domain Filtering

Allowed:

```
example.com/about
example.com/contact
```

Ignored:

```
facebook.com
linkedin.com
```

### URL Deduplication

Uses:

```javascript
Set()
```

to avoid duplicate crawling.

---

## SEO Checks Implemented

Each crawled page is analyzed for:

### Title Tag

Checks:

* Exists
* Length between 30–65 characters

Issues:

```
TITLE_MISSING
TITLE_LENGTH_INVALID
```

---

### Meta Description

Checks:

* Exists
* Length between 70–160 characters

Issues:

```
META_DESCRIPTION_MISSING
META_DESCRIPTION_INVALID
```

---

### H1 Validation

Checks:

* Exactly one H1 exists

Issue:

```
INVALID_H1_COUNT
```

---

### Canonical Tag

Checks:

```html
<link rel="canonical">
```

Issue:

```
CANONICAL_MISSING
```

---

### Noindex Detection

Checks:

```html
<meta name="robots" content="noindex">
```

Issue:

```
NOINDEX_PAGE
```

---

### HTTP Status

Checks:

* 200 responses
* Non-200 pages

Issue:

```
PAGE_UNREACHABLE
```

---

### Page Size

Checks:

* Larger than 2 MB

Issue:

```
PAGE_TOO_LARGE
```

---

### Internal Links

Counts:

```html
<a href="">
```

links on the page.

---

## Database Schema

```javascript
Audit {
    url,

    summary: {
        missing_titles,
        multiple_h1,
        noindex_pages,
        non_200_pages
    },

    pages: [
        {
            url,
            status_code,
            issues,
            metrics
        }
    ]
}
```

---

## Assumptions

* Navigation links exist within `<nav>` elements.
* Only same-domain URLs are crawled.
* Crawl depth is limited to one level.
* JavaScript-rendered content is not executed.
* Relative URLs are converted to absolute URLs.

---

## Potential Improvements

### 1. Background Job Processing

Current:

```
Audit runs synchronously
```

Improvement:

* BullMQ
* Redis Queue

Benefits:

* Non-blocking API responses
* Better scalability

---

### 2. Browser-Based Crawling

Current:

```
Axios + Cheerio
```

Improvement:

* Playwright
* Puppeteer

Benefits:

* Supports JavaScript-rendered websites.

---

### 3. Rate Limiting

Add:

* Express Rate Limit

Benefits:

* Prevent abuse.

---

### 4. Request Validation

Add:

* Zod
* Joi

Benefits:

* Strong request validation.

---

### 5. Caching

Add:

* Redis

Benefits:

* Faster repeated audits.

---

### 6. Testing

Add:

* Jest
* Supertest

Benefits:

* Automated API testing.

---

## Running Locally

Install dependencies:

```bash
npm install
```

Run backend:

```bash
npm run dev
```

---

## Running with Docker

```bash
docker compose up --build
```

Services started:

* Backend API
* MongoDB
* Frontend
