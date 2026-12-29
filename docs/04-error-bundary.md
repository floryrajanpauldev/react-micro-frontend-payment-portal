# Error Boundaries in Micro-Frontend Architecture

## 1. What is an Error Boundary?

An Error Boundary is a React component that catches JavaScript errors in its child component tree and displays a fallback UI instead of allowing the entire application to crash.

In our micro-frontend architecture, the Container loads independently deployed remote applications using Webpack Module Federation.

If a remote application is unavailable or fails to load, an Error Boundary helps isolate that failure.

## 2. Why do we need Error Boundaries?

Consider this scenario:

- Container is running on port 3000.
- Auth is running on port 3001.
- Make Payment is running on port 3002.
- Manage Payments is unavailable on port 3003.

Without Error Boundaries, a remote loading failure can affect the Container's rendered UI.

With Error Boundaries, the Container can display a fallback message for the unavailable remote while keeping the other applications accessible.

## 3. Implementation

**Location:**

`apps/container/src/components/ErrorBoundary.tsx`

We created a reusable Error Boundary using a React class component.

It uses:

- `getDerivedStateFromError()` to update the component state when an error occurs.
- `hasError` to track whether a child component has failed.
- `fallback` to display an alternative UI when an error is caught.

## 4. Usage in Container

Each remote application is wrapped in its own Error Boundary.

```tsx
<ErrorBoundary fallback={<p>Auth is currently unavailable.</p>}>
    <Suspense fallback={<p>Loading Auth...</p>}>
        <AuthApp />
    </Suspense>
</ErrorBoundary>
```

The same pattern is used for Make Payment and Manage Payments.

## 5. Error Boundary vs Suspense

| Feature | Responsibility |
|---|---|
| Error Boundary | Handles rendering and loading errors |
| Suspense | Displays fallback UI while a lazy component is loading |

Both are used together to provide a better loading and error-handling experience.

## 6. Important Considerations

- Error Boundaries catch errors during rendering and component loading, including errors thrown when a lazy component fails to load.
- Each remote has its own Error Boundary so failures can be isolated.
- Error Boundaries do not prevent Webpack from requesting a remote entry.
- If a remote is unavailable, the failed network request may still appear in the browser console.
- React Router can help load remote applications only when their routes are visited.

**Architecture decision:** Keep Error Boundaries around individual remote applications to improve the resilience of the Container application.

## 7. Isolating Errors Between Micro-Frontends

### Scenario

During testing, the Manage Payments remote application was stopped while the Container, Auth, and Make Payment applications were running.

When navigating to Manage Payments, the ErrorBoundary correctly displayed the fallback message:

`Manage Payments is unavailable.`

However, navigating back to Auth and Make Payment also displayed their fallback messages instead of rendering their applications.

### Root Cause

Each ErrorBoundary maintains its own error state.

When React reuses a component instance during route transitions, the ErrorBoundary's existing error state can remain instead of resetting automatically.

### Solution: Assign Unique Keys

Added a unique `key` to each ErrorBoundary in the Container application's `App.tsx`.

**Auth:**

```tsx
<ErrorBoundary
    key="auth"
    fallback={<p>Auth is unavailable.</p>}
>

<ErrorBoundary
    key="make-payment"
    fallback={<p>Make Payment is unavailable.</p>}
>
<ErrorBoundary
    key="manage-payments"
    fallback={<p>Manage Payments is unavailable.</p>}
>
```

## Why Does This Work?
React uses keys to identify component instances.

Providing unique keys ensures that each ErrorBoundary has its own identity. When switching between routes, React can create a fresh boundary instance rather than retaining an error state from another route.


## Key Takeaway
Each micro-frontend should have independent error handling.

A failure in one remote application should not prevent other remote applications from rendering.

Using separate ErrorBoundary instances with unique keys helps isolate error states between routes.

Note: React.lazy caches a rejected loading promise. If an unavailable remote is restarted after a failed load, a full browser refresh may still be necessary to retry the import.

## References

- [React – Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [React – Suspense](https://react.dev/reference/react/Suspense)
- [Webpack – Module Federation](https://webpack.js.org/concepts/module-federation/)