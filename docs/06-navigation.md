# Navigation Bar

## 1. Overview

The Container application provides a central navigation bar that allows users to navigate between independently running micro-frontend applications.

The navigation is implemented using React Router's `NavLink` component.

The navigation bar is maintained by the Container application rather than individual remote applications.

## 2. Project Structure

The navigation-related files are organized as follows:

    apps/
    └── container/
        └── src/
            ├── components/
            │   ├── NavBar.tsx
            │   ├── NavBar.css
            │   └── ErrorBoundary.tsx
            ├── App.tsx
            ├── bootstrap.tsx
            ├── index.tsx
            └── global.d.ts

## 3. Navigation Component

Created `src/components/NavBar.tsx`.

The component provides navigation links for three micro-frontends:

- Auth
- Make Payment
- Manage Payments

### Implementation

    import { NavLink } from "react-router";
    import "./NavBar.css";

    function NavBar() {
        return (
            <nav>
                <ul>
                    <li>
                        <NavLink
                            to="/auth"
                            className={({ isActive }) =>
                                isActive ? "active-link" : "nav-link"
                            }
                        >
                            Auth
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/make-payment"
                            className={({ isActive }) =>
                                isActive ? "active-link" : "nav-link"
                            }
                        >
                            Make Payment
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/manage-payments"
                            className={({ isActive }) =>
                                isActive ? "active-link" : "nav-link"
                            }
                        >
                            Manage Payments
                        </NavLink>
                    </li>
                </ul>
            </nav>
        );
    }

    export default NavBar;

## 4. React Router – NavLink

Used `NavLink` instead of `Link` to support active route detection.

The `isActive` property determines whether a navigation link matches the current route.

Example:

    <NavLink
        to="/auth"
        className={({ isActive }) =>
            isActive ? "active-link" : "nav-link"
        }
    >
        Auth
    </NavLink>

- `isActive`: Indicates whether the current route matches the link.
- `active-link`: CSS class applied to the active navigation link.
- `nav-link`: CSS class applied to inactive navigation links.

This allows users to identify which application they are currently viewing.

## 5. CSS Styling

Created `src/components/NavBar.css` to style the navigation bar.

### Implementation

    nav ul {
        display: flex;
        gap: 24px;
        list-style: none;
        padding: 12px 0;
    }

    nav a {
        text-decoration: none;
        color: #555;
        font-weight: 500;
    }

    nav a.active-link {
        color: #e67e22;
        font-weight: bold;
        border-bottom: 2px solid #e67e22;
        padding-bottom: 6px;
    }

    nav a.nav-link:hover {
        color: #e67e22;
    }

### Styling details

- `display: flex`: Displays navigation items horizontally.
- `gap`: Adds spacing between navigation links.
- `list-style: none`: Removes default bullet points.
- `active-link`: Highlights the currently selected route.
- `:hover`: Changes the link color when the user hovers over it.

## 6. TypeScript CSS Declaration

TypeScript needs to recognize CSS imports used inside TypeScript files.

Created `src/global.d.ts` with the following declaration:

    declare module "*.css";

This tells TypeScript that CSS files can be imported into the application.

The CSS declaration resolves the TypeScript error:

`TS2882: Cannot find module or type declarations for side-effect import of CSS.`

## 7. Integration with Container

Imported and rendered the `NavBar` component inside `BrowserRouter`, outside the `Routes` component.

    <BrowserRouter>
        <div>
            <h1>Payment Portal</h1>

            <NavBar />

            <Routes>
                {/* Application routes */}
            </Routes>
        </div>
    </BrowserRouter>

### Why is NavBar outside Routes?

Placing `NavBar` outside `Routes` ensures that the navigation bar remains visible while users switch between different application routes.

The individual remote applications are rendered inside their respective routes.

## 8. Application Routes

| Application | Route |
|---|---|
| Auth | `/auth` |
| Make Payment | `/make-payment` |
| Manage Payments | `/manage-payments` |

The root route `/` redirects users to `/auth`.

## 9. Benefits

- Provides centralized navigation across micro-frontends.
- Keeps navigation logic within the Container application.
- Allows users to switch between applications without a full-page refresh.
- Highlights the currently selected application.
- Supports lazy loading of remote applications through React Router.
- Keeps the navigation component independent of individual remote applications.

## 10. Official References

- [React Router – NavLink](https://reactrouter.com/api/components/NavLink)
- [React Router – BrowserRouter](https://reactrouter.com/api/declarative-routers/BrowserRouter)
- [React Router – Routes](https://reactrouter.com/api/components/Routes)
- [TypeScript – Declaration Files](https://www.typescriptlang.org/docs/handbook/2/type-declarations.html)

---

**Implementation status:** Completed

The Container application now provides centralized navigation between Auth, Make Payment, and Manage Payments micro-frontends.