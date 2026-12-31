# Payment Portal Backend

## Overview

The Payment Portal backend is a REST API built using **Python, FastAPI, SQLAlchemy, and SQLite**.

It provides the backend services required by the Make Payment and Manage Payments micro-frontends.

The backend is responsible for:
- Creating new payments.
- Retrieving existing payments.
- Deleting payments.
- Persisting payment information in a SQLite database.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | REST API framework |
| SQLAlchemy | Object Relational Mapper (ORM) |
| SQLite | Relational database |
| Pydantic | Request validation and response schemas |
| Uvicorn | ASGI server |

## Project Structure

```text
backend/
├── main.py
├── database.py
├── models.py
├── schemas.py
├── requirements.txt
├── README.md
└── payments.db  # Generated at runtime; not committed
```

### File Responsibilities

- **main.py** – Initializes FastAPI, configures CORS middleware, and defines payment API endpoints.
- **database.py** – Configures the SQLite database engine, session factory, and database dependency.
- **models.py** – Defines the SQLAlchemy Payment database model.
- **schemas.py** – Defines Pydantic schemas for request validation and API responses.
- **requirements.txt** – Lists Python dependencies.

## Getting Started

### Prerequisites

- Python 3.10 or later
- pip

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Create a virtual environment

```bash
python3 -m venv venv
```

### 3. Activate the virtual environment

macOS / Linux:

```bash
source venv/bin/activate
```

Windows:

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the backend server

```bash
uvicorn main:app --reload --port 8001
```

The backend will be available at:

`http://localhost:8001`

## API Documentation

FastAPI provides interactive API documentation through Swagger UI.

Open:

`http://localhost:8001/docs`

You can explore and test the available endpoints directly from Swagger.

## API Endpoints

Base URL: `http://localhost:8001`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend availability |
| POST | `/payments` | Create a new payment |
| GET | `/payments` | Retrieve all payments |
| DELETE | `/payments/{payment_id}` | Delete a payment by ID |

### Create Payment

**POST** `/payments`

Example request:

```json
{
  "payee_name": "Electric Company",
  "amount": "125.50",
  "payment_date": "2027-01-05",
  "from_account": "checking"
}
```

The API validates the request and persists the payment in the database.

A successful request returns HTTP `201 Created` with the newly created payment, including its generated ID.

### Retrieve Payments

**GET** `/payments`

Returns all payments stored in the database.

### Delete Payment

**DELETE** `/payments/{payment_id}`

Deletes the payment matching the supplied ID.

- Successful deletion returns a confirmation message.
- If the payment does not exist, the API returns HTTP `404 Not Found`.

## Database

The application uses SQLite for local development.

SQLAlchemy manages database connections and maps the Payment model to the `payments` table.

Payment fields:

| Field | Type | Description |
|---|---|---|
| id | Integer | Primary key |
| payee_name | String | Payment recipient |
| amount | Numeric(10,2) | Payment amount |
| payment_date | Date | Scheduled payment date |
| from_account | String | Source account |

The database tables are initialized through SQLAlchemy when the application starts.

## Frontend Integration

The backend is shared by the independently running micro-frontends.

- **Make Payment** communicates with the backend to submit new payments.
- **Manage Payments** retrieves payments and handles payment deletion.

The frontend applications communicate with the FastAPI backend through HTTP requests using the Fetch API.

CORS middleware allows requests from the local frontend application origins.

## Error Handling and Validation

- Pydantic validates incoming payment data.
- Payment amounts must be greater than zero and cannot exceed 100,000.
- Payment amounts support a maximum of two decimal places.
- SQLAlchemy handles database persistence.
- The API returns appropriate HTTP status codes for successful operations and missing resources.

## Future Enhancements

- Replace SQLite with PostgreSQL for production.
- Introduce authentication and authorization at the backend.
- Add automated backend tests using pytest.
- Add environment-based configuration.
- Deploy the API using AWS infrastructure.

---

**Part of the React Micro-Frontend Payment Portal project.**