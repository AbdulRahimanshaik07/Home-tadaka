# AI Agent Instructions for Home Tadaka

## Project Overview
Home Tadaka is a Flask-based web application connecting customers with home chefs for healthy meal delivery. The project follows a clear separation between frontend (HTML/Tailwind) and backend (Python/Flask) with MongoDB as the database.

## Architecture & Structure

### Backend (`/backend`)
- **App Entry**: `app.py` - Flask application factory pattern with blueprint registration
- **Data Layer**: 
  - `database.py` - MongoDB connection management using PyMongo
  - `models/*.py` - Domain models with CRUD operations (e.g., `customer_model.py`, `chef_model.py`)
- **Routes**: `routes/*.py` - API endpoints organized by domain (customer, chef, mart, general)

### Frontend (`/frontend`)
- **Templates**: Jinja2 templates in `templates/` with `layout.html` as base template
- **Static Assets**: 
  - CSS: Tailwind via CDN with custom overrides in `static/css/tailwind.css`
  - JS: Vanilla JavaScript in `static/js/app.js`

## Development Workflow

### Environment Setup
```bash
python -m venv .venv
.\.venv\Scripts\activate  # Windows
pip install -r requirements.txt
```

### Configuration
Required environment variables (set before running):
- `FLASK_APP=backend.app`
- `FLASK_ENV=development`
- `MONGO_URI=mongodb://localhost:27017`
- `MONGO_DB=home_tadaka`

### Running the Application
```bash
flask run --reload
```
Access at http://127.0.0.1:5000

## Key Patterns & Conventions

### Database Operations
- All MongoDB interactions go through `database.py`'s `get_collection()` function
- Models use type hints and handle BSON ObjectId conversion
- Example from `customer_model.py`:
  ```python
  from bson import ObjectId
  from ..database import get_collection
  
  def get_customer_by_id(customer_id: str) -> Optional[Dict[str, Any]]:
      return get_collection("customers").find_one({"_id": ObjectId(customer_id)})
  ```

### API Structure
- All API routes are prefixed with `/api`
- Routes are organized by domain in separate blueprints
- RESTful conventions for CRUD operations

### Frontend Integration
- Templates extend `layout.html` for consistent structure
- Tailwind classes used for styling
- API calls handled via vanilla JavaScript

## Common Tasks
- Adding new API endpoint: Create route function in appropriate `routes/*.py` file
- Creating new model: Add new file in `models/` following existing patterns
- Frontend changes: Modify templates in `frontend/templates/` and use Tailwind classes