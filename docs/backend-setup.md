## Backend Setup

The Payment Portal uses a FastAPI backend to manage payment operations and persist payment data using SQLAlchemy and SQLite.

### Start the Backend

```bash
cd backend

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the API server
uvicorn main:app --reload --port 8001
```

### API Documentation

Once the backend is running, access the interactive Swagger documentation:

http://localhost:8001/docs

For detailed backend architecture, setup instructions, database design, and API endpoints, see backend-guide readme