# React Router in Micro-Frontend Architecture

## 1. Overview

React Router is used in the Container application to manage navigation between the independently developed micro-frontends.

Instead of rendering all remote applications together, each remote is associated with its own route.

This allows the Container to load a remote application only when the user visits its route.

## 2. Installation

From the Container application:

```bash
cd apps/container
npm install react-router
```

## 3. Application Routes

| Route | Micro-Frontend |
|---|---|
| `/` | Redirects to `/auth` |
| `/auth` | Auth |
| `/make-payment` | Make Payment |
| `/manage-payments` | Manage Payments |
| `*` | Page Not Found |

## 4. Implementation

**Location:** `apps/container/src/App.tsx`

### Import routing components

```tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
```

### Configure the routes

The Container uses `BrowserRouter` to enable client-side routing.

- `BrowserRouter` provides routing functionality.
- `Routes` contains the application's route definitions.
- `Route` maps a URL path to a component.
- `Navigate` redirects users to another route.

The root route redirects to `/auth`:

```tsx
<Route path="/" element={<Navigate to="/auth" replace />} />
```

Each remote is loaded using `React.lazy()` and rendered inside its own `Suspense` and `ErrorBoundary`.

Example:

```tsx
<Route path="/auth" element={
    <ErrorBoundary fallback={<p>Auth is unavailable.</p>}>
        <Suspense fallback={<p>Loading Auth...</p>}>
            <AuthApp />
        </Suspense>
    </ErrorBoundary>
} />
```

The same approach is used for Make Payment and Manage Payments.

A catch-all route handles unknown paths:

```tsx
<Route path="*" element={<p>Page not found.</p>} />
```

## 5. Lazy Loading and Remote Availability

Before introducing routing, all three remote components were rendered immediately inside Container.

If one remote was unavailable, its loading failure could affect the overall application experience.

With React Router:

- Remote applications are loaded when their respective routes are visited.
- An unavailable remote does not prevent Container from starting.
- Other remote applications remain accessible.
- Error Boundaries display fallback messages when a remote fails to load.

For example, if Manage Payments is unavailable, users can still access Auth and Make Payment.

## 6. Architecture Benefits

- **Independent loading:** Each micro-frontend loads only when needed.
- **Failure isolation:** An unavailable remote does not prevent other routes from working.
- **Improved performance:** Avoids loading remote applications that the user has not visited.
- **Clear navigation:** Each micro-frontend has its own URL.
- **Separation of concerns:** Container manages navigation while individual remotes own their application functionality.

## 7. Next Steps

1. Add a navigation bar in Container.
2. Add active route styling.
3. Implement authentication and protected routes.
4. Define navigation and communication between micro-frontends.
5. Handle remote loading and error states consistently.

## References

- [React Router – Official Documentation](https://reactrouter.com/)
- [React Router – BrowserRouter](https://reactrouter.com/api/declarative-routers/BrowserRouter)
- [React Router – Routes](https://reactrouter.com/api/components/Routes)
- [React Router – Route](https://reactrouter.com/api/components/Route)
- [React Router – Navigate](https://reactrouter.com/api/components/Navigate)
- [React – Lazy](https://react.dev/reference/react/lazy)
- [React – Suspense](https://react.dev/reference/react/Suspense)