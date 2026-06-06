# FinPilot AI – Personal Finance Copilot

> AI-powered personal finance platform built with FastAPI, Next.js, PostgreSQL, Scikit-learn, and Gemini AI.

[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://postgresql.org)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python)](https://python.org)

---

## Features

| Module | Technology |
|---|---|
| Expense Categorization | Random Forest Classifier (Scikit-learn) |
| Expense Forecasting | Linear Regression + Random Forest Regressor |
| Anomaly Detection | Isolation Forest |
| Savings Recommendations | Rule-based engine with category analysis |
| AI Financial Advisor | Google Gemini 1.5 Flash |
| Authentication | JWT + bcrypt |
| Database | PostgreSQL via SQLAlchemy ORM |
| Frontend | Next.js 14, Tailwind CSS, Recharts, Framer Motion |

---

## Project Structure

```
finpilot-ai/
├── backend/
│   ├── main.py                  # FastAPI app entry point
│   ├── config.py                # Pydantic settings
│   ├── database.py              # SQLAlchemy engine + session
│   ├── auth.py                  # JWT + password hashing
│   ├── models/
│   │   └── models.py            # SQLAlchemy ORM models
│   ├── ml/
│   │   ├── categorizer.py       # Random Forest categorization
│   │   ├── forecaster.py        # Expense forecasting
│   │   ├── anomaly_detector.py  # Isolation Forest
│   │   ├── recommender.py       # Savings recommendations
│   │   └── models/              # Saved .joblib model files
│   ├── routers/
│   │   ├── auth.py
│   │   ├── transactions.py
│   │   ├── analytics.py
│   │   ├── forecast.py
│   │   ├── anomalies.py
│   │   ├── recommendations.py
│   │   └── ai_advisor.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── app/                 # Next.js App Router pages
│   │   │   ├── page.tsx         # Landing page
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── dashboard/
│   │   │   ├── analytics/
│   │   │   ├── forecast/
│   │   │   ├── anomalies/
│   │   │   ├── recommendations/
│   │   │   ├── advisor/
│   │   │   ├── upload/
│   │   │   └── settings/
│   │   ├── components/
│   │   │   ├── layout/          # Sidebar, DashboardLayout
│   │   │   └── ui/              # StatCard, HealthScore
│   │   └── lib/
│   │       ├── api.ts           # Axios API client
│   │       ├── auth-context.tsx # Auth state
│   │       └── utils.ts         # Helpers + constants
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
├── sample_transactions.csv
└── README.md
```

---

## Quick Start (Docker — Recommended)

### 1. Clone and configure

```bash
git clone <your-repo-url> finpilot-ai
cd finpilot-ai
cp .env.example .env
```

### 2. Add your Gemini API key

Edit `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
SECRET_KEY=your_random_secret_key_here
```

Get a free Gemini API key at: https://aistudio.google.com/app/apikey

### 3. Start all services

```bash
docker compose up --build
```

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |
| PostgreSQL | localhost:5432 |

---

## Local Development (Without Docker)

### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export DATABASE_URL=postgresql://finpilot:finpilot123@localhost:5432/finpilot
export SECRET_KEY=your_secret_key
export GEMINI_API_KEY=your_gemini_key

# Start PostgreSQL (if not using Docker)
# Then run:
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend

npm install

# Create .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

npm run dev
```

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://finpilot:finpilot123@db:5432/finpilot` |
| `SECRET_KEY` | JWT signing secret | `supersecretkey_change_in_production` |
| `ALGORITHM` | JWT algorithm | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Token expiry | `43200` (30 days) |
| `GEMINI_API_KEY` | Google Gemini API key | Required for AI Advisor |
| `NEXT_PUBLIC_API_URL` | Backend URL for frontend | `http://localhost:8000` |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register new user |
| POST | `/login` | Login, returns JWT |
| POST | `/upload` | Upload CSV transactions |
| GET | `/transactions` | List user transactions |
| DELETE | `/transactions/{id}` | Delete transaction |
| GET | `/analytics` | Spending analytics |
| GET | `/forecast` | ML expense forecast |
| GET | `/anomalies` | Anomaly detection results |
| GET | `/recommendations` | Savings recommendations |
| POST | `/ai/chat` | Chat with AI advisor |
| GET | `/health` | Health check |

Full interactive docs: **http://localhost:8000/docs**

---

## Testing the App

1. Register an account at http://localhost:3000/register
2. Go to **Upload** and upload `sample_transactions.csv` (included in repo)
3. Navigate to **Dashboard** to see spending overview
4. Check **Analytics** for detailed charts
5. View **Forecast** for ML predictions
6. Check **Anomalies** — the ₹25,000 hospital bill will be flagged
7. Read **Insights** for personalized savings recommendations
8. Chat with **AI Advisor** — ask "How can I reduce my food expenses?"

---

## ML Models

### Expense Categorization
- **Model**: Random Forest Classifier
- **Features**: TF-IDF on transaction description (bigrams, 5000 features)
- **Categories**: Food, Shopping, Transportation, Entertainment, Bills, Healthcare, Education, Miscellaneous
- **Training**: Auto-trains on first upload; model saved to `backend/ml/models/categorizer.joblib`

### Expense Forecasting
- **Models**: Linear Regression + Random Forest Regressor (both trained, best selected by MAE)
- **Input**: Monthly aggregated spending history
- **Output**: 3-month predictions with MAE, RMSE, R²

### Anomaly Detection
- **Model**: Isolation Forest (contamination=0.1)
- **Input**: Transaction amounts
- **Output**: Anomaly score (0–1), Normal/Suspicious label

---

## Deployment

### Production with Docker

```bash
# Generate secure secret key
python -c "import secrets; print(secrets.token_hex(32))"

# Update .env with production values
# Then:
docker compose up -d --build
```
## Screenshots

![Dashboard](Screenshots/FIN%201.png)

![Analytics](Screenshots/FIN%202.png)

![AI Advisor](Screenshots/FIN%203.png)


### Scaling

- Frontend: Deploy to Vercel (`vercel deploy` from `/frontend`)
- Backend: Deploy to Railway, Render, or any Docker host
- Database: Use managed PostgreSQL (Supabase, Neon, RDS)

---

## Portfolio Highlights

- **4 ML models** integrated end-to-end (train → save → serve via API)
- **Gemini AI** with contextual financial data injection
- **JWT authentication** with bcrypt password hashing
- **PostgreSQL** with SQLAlchemy ORM, auto-migrations on startup
- **Production Docker** setup with health checks
- **REST API** with FastAPI + automatic OpenAPI docs
- **Responsive dark UI** with Recharts data visualizations

---

## Tech Stack

**Backend**: Python 3.11, FastAPI 0.111, SQLAlchemy 2.0, PostgreSQL 16  
**ML**: Scikit-learn 1.4, Pandas 2.2, NumPy 1.26, Joblib  
**AI**: Google Generative AI (Gemini 1.5 Flash)  
**Frontend**: Next.js 14, TypeScript, Tailwind CSS, Recharts, Framer Motion  
**Auth**: python-jose (JWT), passlib (bcrypt)  
**DevOps**: Docker, Docker Compose  
