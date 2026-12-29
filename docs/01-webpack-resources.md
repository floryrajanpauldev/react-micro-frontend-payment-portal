# Webpack 5 – Learning Resources

This document contains official documentation and reference links used while building the React Micro-Frontend Payment Portal.

## 1. Webpack Fundamentals

| Topic | Official Documentation |
|---|---|
| Development | [Webpack Development Guide](https://webpack.js.org/guides/development/) |
| Configuration | [Webpack Configuration](https://webpack.js.org/configuration/) |
| Entry and Output | [Entry and Output](https://webpack.js.org/concepts/entry-points/) |
| Loaders | [Webpack Loaders](https://webpack.js.org/concepts/loaders/) |
| Plugins | [Webpack Plugins](https://webpack.js.org/concepts/plugins/) |
| Module Resolution | [Module Resolution](https://webpack.js.org/concepts/module-resolution/) |
| Mode | [Webpack Mode](https://webpack.js.org/configuration/mode/) |

## 2. Development and Production

| Topic | Official Documentation |
|---|---|
| Development Server | [Webpack DevServer](https://webpack.js.org/configuration/dev-server/) |
| Source Maps | [Webpack Devtool](https://webpack.js.org/configuration/devtool/) |
| Production Builds | [Production Guide](https://webpack.js.org/guides/production/) |
| Configuration Merging | [webpack-merge](https://github.com/survivejs/webpack-merge) |

## 3. React and TypeScript Integration

| Topic | Official Documentation |
|---|---|
| React | [React Documentation](https://react.dev/) |
| TypeScript | [TypeScript Documentation](https://www.typescriptlang.org/docs/) |
| ts-loader | [ts-loader](https://github.com/TypeStrong/ts-loader) |
| HtmlWebpackPlugin | [HtmlWebpackPlugin](https://github.com/jantimon/html-webpack-plugin) |

## 4. Module Federation

Our project uses Webpack 5 Module Federation to integrate independently developed React applications.

| Topic | Official Documentation |
|---|---|
| Module Federation Concepts | [Module Federation](https://webpack.js.org/concepts/module-federation/) |
| Module Federation Configuration | [ModuleFederationPlugin](https://webpack.js.org/plugins/module-federation-plugin/) |

## 5. Project Architecture

The project contains four independent React applications:

- Container – Host application that integrates the remote applications.
- Auth – Authentication functionality.
- Make Payment – Payment creation.
- Manage Payments – Payment viewing and deletion.

Each application has its own dependencies, Webpack configuration, and build process.

---

*These resources serve as the official technical references for the implementation and architectural decisions in this project.*