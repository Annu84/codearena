# CodeArena

A full-stack online code judge platform — write code, submit it against real test cases, and get an instant verdict. Built from scratch with a focus on backend engineering: sandboxed code execution, queue-based concurrency, and a real dataset of 974 coding problems.

# Demo
![CodeArena Demo](./demo.gif)

# Live Demo
https://codearena-ypg2.onrender.com

Note on the live demo: the code execution feature (sandboxed Docker execution) requires a background worker process and Docker access, which free-tier hosting platforms don't support for security reasons. Everything else — browsing problems, signup/login, viewing problem descriptions, submission history — is fully live and functional. The full experience, including live code execution and verdicts, is demonstrated in the GIF below and works completely when run locally (see Running Locally below).

Feature	               Live on Render	       Local (with Docker)
Browse 974 problems	       ✅	                     ✅
Signup / Login	           ✅	                     ✅
Submission history	       ✅	                     ✅
Code editor (Monaco)	     ✅	                     ✅
Code execution & verdicts	 ❌ (see note above)	   ✅

## Features

- **Secure code execution** — user-submitted code runs inside isolated Docker containers with no network access, memory/CPU limits, and enforced timeouts
- **Queue-based architecture** — submissions are processed through a Redis-backed job queue (BullMQ), with controlled concurrency so simultaneous submissions don't overload the server
- **Real judge logic** — supports two verification styles:
  - stdin/stdout comparison (classic style)
  - function + assert-based verification (for the imported problem set)
- **974 real problems** — imported from the MBPP (Mostly Basic Python Problems) dataset
- **Authentication** — JWT-based signup/login with bcrypt password hashing
- **Submission history** — logged-in users can view past submissions, including the exact code they submitted
- **Rate limiting** — Redis-based rate limiter (max 5 submissions/minute per user) to prevent abuse
- **Code editor** — Monaco Editor (the engine behind VS Code) for a real IDE-like experience in the browser

## Tech Stack

**Frontend:** React (Vite), React Router, Axios, Monaco Editor

**Backend:** Node.js, Express, PostgreSQL, Redis, BullMQ, Docker, bcrypt, JWT

## Architecture

```
Browser (React)
      │
      ▼
Express API Server ──► Redis Queue (BullMQ) ──► Worker
      │                                            │
      ▼                                            ▼
PostgreSQL (users,                      Docker container (sandboxed
submissions, problems,                  execution, resource limits,
test cases)                             timeout enforcement)
```

1. User submits code through the React frontend
2. Express API authenticates the request (JWT) and applies rate limiting
3. The job is added to a Redis queue rather than executed immediately
4. A worker process picks up the job, runs the code inside a restricted Docker container, and checks the output against the problem's test cases
5. The verdict (Accepted / Wrong Answer / Runtime Error) is saved to PostgreSQL and returned to the frontend

## Running Locally

### Prerequisites
- Node.js
- Docker Desktop

### Setup

```bash
# Start Redis and PostgreSQL
docker run -d --name redis-server -p 6379:6379 redis
docker run -d --name postgres-db -e POSTGRES_PASSWORD=yourpassword -p 5432:5432 -v pgdata:/var/lib/postgresql postgres

# Backend
cd executor
npm install
# create a .env file (see .env.example)
node setup/02_run_users_submisisions_setup.js
node setup/04_run_problems_setup.js
node setup/05_download_mbpp_dataset.js
node setup/06_import_mbpp.js
node 05_api_server.js       # terminal 1
node 06_worker.js           # terminal 2

# Frontend
cd frontend
npm install
npm run dev
```

