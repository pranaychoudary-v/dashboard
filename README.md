# AI-Powered College Dashboard for Malla Reddy University

Full-stack React, Tailwind CSS, Chart.js, Framer Motion, FastAPI, and MySQL dashboard.

## Structure

- `frontend/` - React dashboard UI with all sidebar routes.
- `backend/` - FastAPI API with JWT login and dashboard endpoints.
- `database/` - MySQL schema and sample data.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

## Streamlit Deployment

Use `streamlit_app.py` as the Streamlit Cloud entry point.

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## MySQL

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample_data.sql
```

Demo login:

- Student: `rohan.patel@mru.edu.in` / `password123`
- Faculty: `ananya.rao@mru.edu.in` / `password123`
- Admin: any `@mru.edu.in` email / `password123`
