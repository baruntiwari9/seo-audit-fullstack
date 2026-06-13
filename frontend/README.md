# SEO Audit Tool - Frontend

## Overview

This is the frontend application for the **SEO Audit Tool** take-home assignment. The application allows users to submit a website URL for SEO analysis and view the audit results through an interactive dashboard.

The frontend is built using **React**, **Vite**, and **Tailwind CSS**, focusing on usability, responsiveness, and clear visualization of SEO issues.

---

## Features

### Audit Submission

* Enter a website URL to start an SEO audit.
* URL validation before submission.
* Loading state while the audit is being processed.
* Error handling for failed audit requests.

### Audit Dashboard

* Displays audit summary metrics:

  * Total Pages Crawled
  * Missing Titles
  * Multiple H1 Tags
  * Noindex Pages
  * Non-200 Status Pages

### Page-Level Analysis

* Expandable table rows for detailed page insights.
* Severity badges for SEO issues.
* Displays page metrics including:

  * Title Length
  * Meta Description Length
  * H1 Count
  * Internal Links Count
  * Page Size

### Navigation

* Header with navigation back to the homepage.
* Ability to start a new audit directly from the results page.

### User Experience

* Loading spinner during API requests.
* Empty state handling.
* Error state handling.
* Responsive design for desktop and tablet devices.

---

## Tech Stack

* **React 19**
* **Vite**
* **React Router DOM**
* **Axios**
* **Tailwind CSS**

---

## Why This Tech Stack?

### React

React provides a component-based architecture that improves code reusability and maintainability. It simplifies state management for dynamic audit results.

### Vite

Vite offers:

* Fast development server startup
* Instant Hot Module Replacement (HMR)
* Optimized production builds

### React Router

Used to manage navigation between:

* Homepage (`/`)
* Audit Results (`/audit/:auditId`)

### Axios

Provides a clean API for HTTP communication with the backend services.

### Tailwind CSS

Chosen for:

* Rapid UI development
* Utility-first styling
* Responsive design support
* Consistent design system

---

## Project Structure

```text
frontend/

├── src/
│
├── components/
│   ├── Header.jsx
│   ├── LoadingSpinner.jsx
│   ├── PageTable.jsx
│   ├── SeverityBadge.jsx
│   └── SummaryCard.jsx
│
├── pages/
│   ├── StartAudit.jsx
│   └── AuditOverview.jsx
│
├── services/
│   └── api.js
│
├── App.jsx
├── main.jsx
└── index.css

├── Dockerfile
├── package.json
├── vite.config.js
└── .env
```

---

## Application Flow

### Start Audit Flow

1. User enters a URL.
2. Frontend validates the input.
3. Sends:

```http
POST /api/audit
```

4. Backend responds with:

```json
{
  "audit_id": "..."
}
```

5. User is redirected to:

```text
/audit/:auditId
```

---

### Audit Results Flow

1. Frontend extracts `auditId` from route parameters.
2. Sends:

```http
GET /api/audit/:auditId
```

3. Backend returns:

* Summary metrics
* Page-level audit data

4. Results are rendered in the dashboard.

---

## Environment Variables

Create a `.env` file in the frontend root:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running Locally

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

---

## Docker Support

Build the Docker image:

```bash
docker build -t seo-audit-frontend .
```

Run the container:

```bash
docker run -p 5173:5173 seo-audit-frontend
```

---

## Future Improvements

### State Management

Introduce:

* Zustand
* Redux Toolkit

For better global state management.

---

### Enhanced UX

* Skeleton loaders
* Toast notifications
* Search and filtering in results table
* Pagination for large audits

---

### Testing

Add:

* Vitest
* React Testing Library

For unit and integration testing.

---

### Accessibility

Improve:

* Keyboard navigation
* ARIA labels
* Screen reader support

---

## Assumptions

* Backend API is available and accessible.
* Audit processing is completed synchronously.
* Users submit valid and reachable URLs.

---

## Author

Barun Tiwari

