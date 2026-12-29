# Authentication Flow

## Overview

The Payment Portal implements a mock authentication flow using Module Federation.

The Auth micro frontend owns the login interface, while the Container application manages authentication state, route protection, and session persistence.

This demonstrates communication between independently running micro frontends through a clearly defined callback contract.

## Architecture

### Auth Micro Frontend

Responsibilities:
- Renders the login form.
- Manages email and password input state.
- Calls the `onLogin` callback when the form is submitted.
- Can run independently using its own bootstrap entry point.

### Container Application

Responsibilities:
- Owns the authentication state.
- Receives login details through the Auth remote's callback.
- Stores the user's email in `sessionStorage`.
- Protects Make Payment and Manage Payments routes.
- Controls navigation based on authentication status.
- Handles logout and clears the session.

## Communication Between Micro Frontends

The Auth remote exposes an `onLogin` callback through its component props.

```tsx
interface AuthProps {
  onLogin: (email: string, password: string) => void;
}
```

The Container passes its login handler to the Auth remote:

```tsx
<AuthApp onLogin={handleLogin} />
```

When the user submits the login form, the Auth remote invokes the callback. The Container then updates its authentication state.

This keeps authentication state centralized in the Container rather than coupling the remote applications together.

## Login Flow

1. The user opens the Auth page.
2. The Auth micro frontend displays the login form.
3. The user enters an email and password.
4. The Auth remote invokes the `onLogin` callback.
5. The Container updates `isAuthenticated` and `userEmail`.
6. The Container stores the email in `sessionStorage`.
7. The user is redirected to `/make-payment`.

## Route Protection

The Container uses React Router to protect application routes.

- `/auth` is accessible when the user is not authenticated.
- `/make-payment` requires authentication.
- `/manage-payments` requires authentication.
- Authenticated users visiting `/auth` are redirected to `/make-payment`.
- Unauthenticated users visiting protected routes are redirected to `/auth`.

The `Navigate` component handles these redirects.

## Session Persistence

The mock implementation uses browser `sessionStorage` to preserve authentication state across page refreshes within the same browser tab session.

The Container initializes its state from the stored email:

```tsx
const [userEmail, setUserEmail] = useState(
  () => sessionStorage.getItem("userEmail") ?? ""
);

const [isAuthenticated, setIsAuthenticated] = useState(
  () => Boolean(sessionStorage.getItem("userEmail"))
);
```

On login, the Container stores the email:

```tsx
sessionStorage.setItem("userEmail", email);
```

On logout, the stored value is removed:

```tsx
sessionStorage.removeItem("userEmail");
```

Only the email is stored. The password is never persisted.

## Logout Flow

1. The user clicks Logout in the NavBar.
2. The Container sets `isAuthenticated` to `false`.
3. The stored email is cleared from React state.
4. The email is removed from `sessionStorage`.
5. Protected routes redirect the user to `/auth`.
6. The Auth navigation link becomes visible again.

## Navigation Behavior

The NavBar receives the following props from the Container:

```tsx
interface NavBarProps {
  isAuthenticated: boolean;
  userEmail: string;
  onLogout: () => void;
}
```

When the user is logged out:
- The Auth link is displayed.
- The email and Logout button are hidden.

When the user is logged in:
- The Auth link is hidden.
- The user's email is displayed.
- The Logout button is displayed.

## Important Implementation Decisions

- Authentication state is owned by the Container.
- The Auth remote communicates with the Container through a callback.
- React Router handles protected routes and redirects.
- `sessionStorage` provides temporary mock session persistence.
- Each micro frontend remains independently runnable.
- The Container does not depend on the internal implementation of the Auth login form.

## Current Limitations and Future Improvements

This is a mock authentication implementation intended to demonstrate micro frontend communication and routing.

Currently:
- Any submitted email and password combination is accepted.
- No backend credential validation is performed.
- No real authentication token or secure session is issued.
- `sessionStorage` is not a secure authentication mechanism.

Future improvements:
- Integrate a backend authentication API.
- Validate credentials on the server.
- Implement secure session or token management.
- Handle expired sessions.
- Add authentication error messages and form validation.
- Add automated authentication tests using Jest and React Testing Library.

## Key Takeaway

The Container owns authentication state and application-level navigation, while the Auth micro frontend owns the login interface.

This separation keeps the micro frontends loosely coupled and allows each application to evolve independently.