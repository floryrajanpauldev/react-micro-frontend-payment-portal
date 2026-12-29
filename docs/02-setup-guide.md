# React Micro-Frontend Payment Portal – Setup Guide

## 1. Project Architecture

This project uses a monorepo containing four independently developed React applications.

| Application | Responsibility | Port |
|---|---|---:|
| Container | Main host application | 3000 |
| Auth | Login and logout | 3001 |
| Make Payment | Create payments | 3002 |
| Manage Payments | View and delete payments | 3003 |

Each application maintains its own dependencies, configuration, build process, and development server.

## 2. Technology Stack

- React 19
- TypeScript
- Webpack 5
- Webpack Module Federation
- npm
- React Router

## 3. Application Setup

Repeat the following steps inside each application directory.

### Step 1: Initialize npm

```bash
npm init -y
```

### Step 2: Install runtime dependencies

```bash
npm install react react-dom
```

### Step 3: Install development dependencies

```bash
npm install -D typescript webpack webpack-cli webpack-dev-server webpack-merge html-webpack-plugin ts-loader @types/react @types/react-dom
```

### Step 4: Configure ES Modules

Add the following property to `package.json`:

```json
"type": "module"
```

### Step 5: Configure npm scripts

```json
"scripts": {
  "start": "webpack serve --config config/webpack.dev.js",
  "build": "webpack --config config/webpack.prod.js"
}
```

### Step 6: Create the application structure

```text
application/
├── config/
│   ├── webpack.common.js
│   ├── webpack.dev.js
│   └── webpack.prod.js
├── public/
│   └── index.html
├── src/
│   ├── App.tsx
│   └── index.tsx
├── package.json
└── tsconfig.json
```

### Step 7: Configure TypeScript

Create `tsconfig.json` with strict type checking, React JSX support, and ES module resolution.

### Step 8: Configure Webpack

- `webpack.common.js`: Shared entry, output, loaders, resolution, and plugins.
- `webpack.dev.js`: Development server and source maps.
- `webpack.prod.js`: Production build settings.

Use `webpack-merge` to combine common and environment-specific configurations.

## 4. Running and Building Applications

Run an individual application:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

Run these commands from the relevant application directory.

## 5. Module Federation

After all four applications run independently, configure Module Federation.

- Container will act as the Host.
- Auth, Make Payment, and Manage Payments will act as Remotes.
- Each Remote will expose the functionality needed by Container.
- React and React DOM will be configured as shared dependencies where appropriate.

## 6. Architecture Principles

- Each application is independently runnable.
- Each application owns its dependencies and configuration.
- No root `package.json` or npm workspaces.
- No shared-types package.
- Integration happens through Module Federation rather than direct application coupling.
