# React Micro Frontend Payment Portal

A portfolio project demonstrating a payment portal built with React, TypeScript, Webpack 5, and Module Federation.

The application follows a micro frontend architecture where independently developed and deployable applications are integrated through a Container (host) application.

## Architecture

The project uses a monorepo structure containing four independently runnable applications.

```text
react-micro-frontend-payment-portal/
├── apps/
│   ├── container/
│   ├── auth/
│   ├── make-payment/
│   └── manage-payments/
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── README.md
├── docs/
├── .gitignore
└── README.md
```

### Applications

| Application | Responsibility | Port |
|---|---|---|
| Container | Host application, routing, authentication state and integration | 3000 |
| Auth | Login interface | 3001 |
| Make Payment | Payment functionality | 3002 |
| Manage Payments | View and manage payments | 3003 |

### Architecture Overview

- **Container:** Loads and integrates the remote applications using Module Federation.
- **Auth:** Provides the login interface and communicates with the Container through a callback contract.
- **Make Payment:** Provides the payment functionality.
- **Manage Payments:** Provides payment management functionality.

Each application has its own dependencies, package.json, Webpack configuration, and build process.

The applications can run and build independently.

## Technology Stack

- React 19
- TypeScript
- Webpack 5
- Webpack Module Federation
- React Router
- CSS
- npm

## Key Implementations

### Module Federation

- Configured the Container as the host application.
- Configured Auth, Make Payment, and Manage Payments as remote applications.
- Exposed remote React components through Module Federation.
- Configured shared React and React DOM dependencies.
- Implemented lazy loading of remote applications.

### Routing and Navigation

- Integrated React Router in the Container.
- Implemented navigation between remote applications.
- Added active navigation styling.
- Implemented route protection based on authentication state.

### Authentication

- Implemented a mock login interface in the Auth remote.
- Established callback-based communication between Auth and Container.
- Centralized authentication state in the Container.
- Added automatic redirection after login.
- Implemented protected routes for Make Payment and Manage Payments.
- Added logout functionality.
- Used sessionStorage for mock session persistence.
- Displayed the logged-in user's email in the navigation bar.

**Note:** Authentication is currently mocked. Any submitted credentials are accepted. Backend credential validation and secure session management are future enhancements.

### Error Handling

- Implemented an Error Boundary in the Container.
- Added separate error handling for remote applications.
- Added Suspense fallbacks for lazy-loaded applications.
- Handled unavailable remote applications without taking down the entire portal.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Each application is independently configured.

Navigate to each application directory and install its dependencies:

```bash
cd apps/container
npm install
```

Repeat for:

```text
apps/auth
apps/make-payment
apps/manage-payments
```

### Environment Configuration

The Container uses environment variables to locate the remote applications.

Configure the development environment in `apps/container/.env.development`:

```env
AUTH_URL=http://localhost:3001
MAKE_PAYMENT_URL=http://localhost:3002
MANAGE_PAYMENTS_URL=http://localhost:3003
```

### Running the Applications

Start each application in a separate terminal.

**Terminal 1 – Container**

```bash
cd apps/container
npm start
```

**Terminal 2 – Auth**

```bash
cd apps/auth
npm start
```

**Terminal 3 – Make Payment**

```bash
cd apps/make-payment
npm start
```

**Terminal 4 – Manage Payments**

```bash
cd apps/manage-payments
npm start
```

Open the Container application:

`http://localhost:3000`

## Documentation

Additional implementation details and technical decisions are documented here:

| Document | Description |
|---|---|
| [Setup Guide](docs/setup-guide.md) | Project setup and configuration |
| [Module Federation Implementation](docs/module-federation-implementation.md) | Host and remote configuration |
| [Webpack Resources](docs/webpack-resources.md) | Webpack configuration and resources |
| [React Router](docs/react-router.md) | Routing implementation |
| [Navigation](docs/navigation.md) | Navigation component and styling |
| [Error Boundary](docs/error-boundary.md) | Remote error handling and isolation |
| [Authentication Flow](docs/authentication-flow.md) | Login, logout, route protection, and session persistence |

## Future Enhancements

- Backend authentication and credential validation.
- Payment creation and management functionality.
- API integration.
- Automated testing with Jest and React Testing Library.
- Production deployment using AWS S3 and CloudFront.

## Project Goals

This project demonstrates practical experience with:

- Micro frontend architecture.
- Webpack Module Federation.
- React and TypeScript.
- Independent application development and deployment.
- Cross-application component contracts.
- Routing and authentication.
- Error handling and resilience.