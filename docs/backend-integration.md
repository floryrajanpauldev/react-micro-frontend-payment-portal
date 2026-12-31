## Backend Integration

The Payment Portal uses a centralized FastAPI backend to provide payment-related services to the micro-frontends.

The backend is independently maintained and runs separately from the React applications.

### Architecture

```mermaid
flowchart TD
    A[Container Application]
    B[Auth Remote]
    C[Make Payment Remote]
    D[Manage Payments Remote]

    A --> B
    A --> C
    A --> D

    C -->|POST /payments| E[FastAPI Backend]
    D -->|GET /payments| E
    D -->|DELETE /payments/id| E

    E --> F[SQLAlchemy ORM]
    F --> G[(SQLite Database)]
```

### Backend Communication

- The Make Payment application sends payment information to the backend through a POST request.
- The Manage Payments application retrieves payment records through a GET request.
- The Manage Payments application sends DELETE requests to remove selected payments.
- FastAPI validates incoming data using Pydantic schemas.
- SQLAlchemy manages database operations and persistence.

### Independent Application Responsibilities

Each micro-frontend maintains its own application code and dependencies.

The backend provides a shared REST API, allowing the payment-related micro-frontends to communicate with a centralized data source without sharing frontend application state.