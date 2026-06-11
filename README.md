# CareerPilot

CareerPilot is an AI-powered interview preparation platform. Paste a job description, upload your resume, and get a personalized interview strategy — technical questions, behavioral questions, skill gap analysis, a day-by-day prep roadmap, and an ATS-friendly resume — all in seconds.

---

## Features

- **Match Score** — See how well your profile fits the job (0–100)
- **Technical Questions** — Role-specific questions with model answers and interviewer intentions
- **Behavioral Questions** — Soft-skill questions tailored to the job and your background
- **Skill Gap Analysis** — Every gap flagged by severity (low / medium / high)
- **Prep Roadmap** — Day-by-day study plan focused on closing your gaps
- **AI Resume Builder** — Generates a tailored, ATS-friendly resume PDF

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, React Router v7, SCSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB (Mongoose) |
| AI | Google Gemini (`@google/genai`) |
| PDF Generation | Puppeteer |
| Auth | JWT (cookies) + bcryptjs |

---

## Project Structure

```
CareerPilot/
├── Frontend/          # React + Vite app
│   └── src/
│       ├── features/
│       │   ├── auth/        # Login, Register, Protected routes
│       │   ├── interview/   # Home, Interview report pages
│       │   └── landing/     # Landing page
│       └── style/
└── Backend/           # Express REST API
    └── src/
        ├── config/          # Database connection
        ├── controllers/     # Auth & Interview controllers
        ├── middlewares/     # Auth & File upload middlewares
        ├── models/          # User, InterviewReport, Blacklist
        ├── routes/          # API routes
        └── services/        # Gemini AI service
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB instance (local or Atlas)
- Google Gemini API key

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the server:

```bash
npm run dev
```

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API calls to the backend at `http://localhost:3000`.

---

## API Overview

### Auth — `/api/auth`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user |
| POST | `/login` | Login and receive JWT cookie |
| POST | `/logout` | Logout and invalidate token |
| GET | `/me` | Get current logged-in user |

### Interview — `/api/interview`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/generate` | Generate interview report (multipart: resume PDF + body) |
| GET | `/reports` | Get all reports for the logged-in user |
| GET | `/reports/:interviewId` | Get a specific report by ID |
| GET | `/resume/:interviewReportId` | Download AI-generated resume PDF |

---

## License

MIT
