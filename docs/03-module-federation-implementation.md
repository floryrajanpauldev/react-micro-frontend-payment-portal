# Module Federation Implementation Guide

## 1. Project Architecture

This project uses Webpack 5 Module Federation to integrate four independently running React applications within a single monorepo.

| Application | Role | Port |
|---|---|---:|
| Container | Host | 3000 |
| Auth | Remote | 3001 |
| Make Payment | Remote | 3002 |
| Manage Payments | Remote | 3003 |

The Container application loads the remote applications at runtime.

Each application has its own `package.json`, dependencies, Webpack configuration, entry point, and build process. Each can run and build independently.

## 2. Implementation Steps

### Phase 1: Prepare asynchronous application startup

**Why is this needed?**

When Module Federation shares dependencies such as React and React DOM, Webpack must initialize the shared dependency scope before an application consumes those modules.

Without an asynchronous boundary, the application may try to consume React too early and produce an error such as:

`Shared module is not available for eager consumption`

We solve this by separating the application entry point from the React rendering code.

Apply this setup to **all four applications**.

**Step 1: Rename the existing startup file**

Inside each application:

`apps/<application-name>/src/`

Rename:

`index.tsx` → `bootstrap.tsx`

Keep the existing React rendering code inside `bootstrap.tsx`.

**Step 2: Create a new `index.tsx`**

Create a new `index.tsx` in the same `src` folder:

```tsx
import("./bootstrap");
```

This dynamic import creates the asynchronous boundary that allows Webpack's Module Federation initialization to complete before the application consumes shared dependencies.

**Step 3: Verify the structure**

Each application should now have:

```text
src/
├── App.tsx
├── bootstrap.tsx
└── index.tsx
```

The responsibilities are:

- `index.tsx`: Starts the application asynchronously.
- `bootstrap.tsx`: Imports React and renders the application.
- `App.tsx`: Contains the application component.

### Phase 2: Configure Auth as a Remote

**Step 1: Open the Auth application**

```bash
cd apps/auth
```

**Step 2: Open `config/webpack.common.js`**

Import the Module Federation plugin:

```js
import webpack from "webpack";

const { ModuleFederationPlugin } = webpack.container;
```

Add the following plugin to the existing `plugins` array, alongside `HtmlWebpackPlugin`:

```js
new ModuleFederationPlugin({
    name: "auth",
    filename: "remoteEntry.js",
    exposes: {
        "./App": "./src/App.tsx"
    },
    shared: {
        react: { singleton: true },
        "react-dom": { singleton: true }
    }
})
```

This configuration:

- Gives the remote the name `auth`.
- Generates the `remoteEntry.js` entry file.
- Exposes `App.tsx` so the Container can consume it.
- Shares React and React DOM as singletons.

**Step 3: Build Auth**

```bash
npm run build
```

Verify that the production build generates:

```text
apps/auth/dist/remoteEntry.js
```

**Step 4: Start Auth**

```bash
npm start
```

Verify that Auth runs at:

`http://localhost:3001`

### Phase 3: Configure Container as the Host

**Step 1: Open a new terminal**

```bash
cd apps/container
```

**Step 2: Open `config/webpack.common.js`**

Import the Module Federation plugin:

```js
import webpack from "webpack";

const { ModuleFederationPlugin } = webpack.container;
```

Add the following plugin to the existing `plugins` array:

```js
new ModuleFederationPlugin({
    name: "container",
    remotes: {
        auth: "auth@http://localhost:3001/remoteEntry.js"
    },
    shared: {
        react: { singleton: true },
        "react-dom": { singleton: true }
    }
})
```

The Container is the Host. It identifies the Auth remote through its remote entry URL.

**Step 3: Add a TypeScript declaration**

Create:

`apps/container/src/remotes.d.ts`

```ts
declare module "auth/App" {
    import { ComponentType } from "react";

    const App: ComponentType;
    export default App;
}
```

This tells TypeScript how to recognize the remote module.

**Step 4: Load Auth inside Container**

Update `apps/container/src/App.tsx`:

```tsx
import { lazy, Suspense } from "react";

const AuthApp = lazy(() => import("auth/App"));

function App() {
    return (
        <div>
            <h1>Payment Portal</h1>

            <Suspense fallback={<p>Loading Auth...</p>}>
                <AuthApp />
            </Suspense>
        </div>
    );
}

export default App;
```

`React.lazy()` loads the remote component asynchronously, and `Suspense` displays a fallback while it loads.

**Step 5: Run both applications**

Terminal 1:

```bash
cd apps/auth
npm start
```

Terminal 2:

```bash
cd apps/container
npm start
```

Verify:

- Auth runs independently at `http://localhost:3001`.
- Container runs at `http://localhost:3000`.
- Container successfully loads Auth.

### Phase 4: Configure Make Payment as a Remote

**Step 1: Open a new terminal**

```bash
cd apps/make-payment
```

**Step 2: Add Module Federation configuration**

In `config/webpack.common.js`, import the plugin and add it to the existing `plugins` array:

```js
import webpack from "webpack";

const { ModuleFederationPlugin } = webpack.container;
```

```js
new ModuleFederationPlugin({
    name: "makePayment",
    filename: "remoteEntry.js",
    exposes: {
        "./App": "./src/App.tsx"
    },
    shared: {
        react: { singleton: true },
        "react-dom": { singleton: true }
    }
})
```

**Step 3: Build and start Make Payment**

```bash
npm run build
npm start
```

Verify that the production build contains `dist/remoteEntry.js` and that the application runs at:

`http://localhost:3002`

**Step 4: Register Make Payment in Container**

In `apps/container/config/webpack.common.js`, update the `remotes` configuration:

```js
remotes: {
    auth: "auth@http://localhost:3001/remoteEntry.js",
    makePayment: "makePayment@http://localhost:3002/remoteEntry.js"
}
```

**Step 5: Add a TypeScript declaration**

In `apps/container/src/remotes.d.ts`, add:

```ts
declare module "makePayment/App" {
    import { ComponentType } from "react";

    const App: ComponentType;
    export default App;
}
```

**Step 6: Load Make Payment inside Container**

In `apps/container/src/App.tsx`, add:

```tsx
const MakePaymentApp = lazy(() => import("makePayment/App"));
```

Render it using `Suspense`:

```tsx
<Suspense fallback={<p>Loading Make Payment...</p>}>
    <MakePaymentApp />
</Suspense>
```

### Phase 5: Configure Manage Payments as a Remote

**Step 1: Open a new terminal**

```bash
cd apps/manage-payments
```

**Step 2: Add Module Federation configuration**

In `config/webpack.common.js`:

```js
import webpack from "webpack";

const { ModuleFederationPlugin } = webpack.container;
```

Add the plugin to the existing `plugins` array:

```js
new ModuleFederationPlugin({
    name: "managePayments",
    filename: "remoteEntry.js",
    exposes: {
        "./App": "./src/App.tsx"
    },
    shared: {
        react: { singleton: true },
        "react-dom": { singleton: true }
    }
})
```

**Step 3: Build and start Manage Payments**

```bash
npm run build
npm start
```

Verify that the production build contains `dist/remoteEntry.js` and that the application runs at:

`http://localhost:3003`

**Step 4: Register Manage Payments in Container**

Update the `remotes` configuration in `apps/container/config/webpack.common.js`:

```js
remotes: {
    auth: "auth@http://localhost:3001/remoteEntry.js",
    makePayment: "makePayment@http://localhost:3002/remoteEntry.js",
    managePayments: "managePayments@http://localhost:3003/remoteEntry.js"
}
```

**Step 5: Add a TypeScript declaration**

In `apps/container/src/remotes.d.ts`, add:

```ts
declare module "managePayments/App" {
    import { ComponentType } from "react";

    const App: ComponentType;
    export default App;
}
```

**Step 6: Load Manage Payments inside Container**

In `apps/container/src/App.tsx`, add:

```tsx
const ManagePaymentsApp = lazy(() => import("managePayments/App"));
```

Render it using `Suspense`:

```tsx
<Suspense fallback={<p>Loading Manage Payments...</p>}>
    <ManagePaymentsApp />
</Suspense>
```

## 3. Integration Testing

Start all four applications in separate terminals.

| Application | Command | URL |
|---|---|---|
| Auth | `cd apps/auth && npm start` | `localhost:3001` |
| Make Payment | `cd apps/make-payment && npm start` | `localhost:3002` |
| Manage Payments | `cd apps/manage-payments && npm start` | `localhost:3003` |
| Container | `cd apps/container && npm start` | `localhost:3000` |

Verify:

- All four applications start independently.
- Each remote works directly through its own URL.
- Container loads all three remotes.
- No shared dependency initialization errors occur.
- Remote loading fallbacks work.
- Browser console does not show Module Federation errors.

**Important:** The development server serves its compiled assets from memory. The `remoteEntry.js` generated by `npm run build` is a production build artifact; when running `npm start`, the development server serves the remote entry from its in-memory compilation.

## 4. Production Build Verification

Build each application independently:

```bash
cd apps/auth
npm run build

cd ../make-payment
npm run build

cd ../manage-payments
npm run build

cd ../container
npm run build
```

Each application should generate its own `dist` folder.

## 5. Architecture Decisions

- **Monorepo:** All four applications live in one repository.
- **Independent applications:** Each application owns its dependencies, configuration, and build process.
- **Module Federation:** Remote components are exposed and consumed at runtime.
- **Shared dependencies:** React and React DOM are configured as singletons.
- **Asynchronous startup:** Each application uses `index.tsx` and `bootstrap.tsx` to avoid consuming shared modules before Webpack initializes the sharing scope.
- **Lazy loading:** Container loads remote components using React lazy loading and Suspense.
- **Local TypeScript declarations:** Container declares the types of remote modules it consumes.
- **No shared application state by default:** Communication between applications will be designed explicitly when authentication and payment flows are implemented.

## 6. Next Implementation Steps

After the initial Module Federation integration:

1. Add React Router to the Container.
2. Create the application navigation and layout.
3. Implement the authentication flow.
4. Define how authentication information is communicated to the other applications.
5. Implement the Make Payment flow.
6. Implement the Manage Payments flow.
7. Add mock API/backend integration.
8. Add Jest and React Testing Library tests.
9. Prepare independent production deployments using AWS S3 and CloudFront.

## 7. Official Documentation

- [Webpack Module Federation Concepts](https://webpack.js.org/concepts/module-federation/)
- [ModuleFederationPlugin](https://webpack.js.org/plugins/module-federation-plugin/)
- [Webpack Configuration](https://webpack.js.org/configuration/)
- [React Lazy](https://react.dev/reference/react/lazy)
- [React Suspense](https://react.dev/reference/react/Suspense)
- [TypeScript Modules](https://www.typescriptlang.org/docs/handbook/modules/introduction.html)

---
