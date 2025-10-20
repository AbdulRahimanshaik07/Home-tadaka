# Home Tadaka

Taste That Cares — a connected ecosystem where customers, home chefs, farmers, and nutrition specialists collaborate for healthy, verified home-cooked meal delivery.

## Stack
- Frontend: HTML + Tailwind CSS (via CDN), Chart.js, Feather Icons
- Backend: Python (Flask)
- Database: MongoDB (PyMongo)

## Project Structure

```
frontend/
  templates/ (Jinja2 HTML)
  static/css/
  static/js/
backend/
  app.py
  database.py
  routes/
  models/
data/
```

## Setup

1) Create virtual environment and install requirements
```
python -m venv .venv
. .venv/Scripts/activate
pip install -r requirements.txt
```

2) Set environment (optional)
```
set FLASK_APP=backend.app
set FLASK_ENV=development
set MONGO_URI=mongodb://localhost:27017
set MONGO_DB=home_tadaka
```

3) Run
```
flask run --reload
```

Open http://127.0.0.1:5000

## Notes
- Tailwind is included via CDN for simplicity; `frontend/static/css/tailwind.css` is available for overrides.
- Seed your MongoDB with meals and ingredients to see content on Customer and Mart pages.


"# Home-tadaka" 
