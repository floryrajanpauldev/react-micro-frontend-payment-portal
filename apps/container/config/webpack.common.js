import path from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import webpack from "webpack";

const { ModuleFederationPlugin } = webpack.container;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
    entry: path.resolve(__dirname, "../src/index.tsx"),

    output: {
        path: path.resolve(__dirname, "../dist"),
        filename: "main.js",
        clean: true
    },

    module: {
        rules: [
            {
                test: /\.tsx?$/,
                exclude: /node_modules/,
                use: "ts-loader"
            }
        ]
    },

    resolve: {
        extensions: [".tsx", ".ts", ".js"]
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "../public/index.html")
        }),
        new ModuleFederationPlugin({
            name: "container",
            remotes: {
                auth: `auth@${process.env.AUTH_URL}/remoteEntry.js`,
                makePayment: `makePayment@${process.env.MAKE_PAYMENT_URL}/remoteEntry.js`,
                managePayments: `managePayments@${process.env.MANAGE_PAYMENTS_URL}/remoteEntry.js`
            },
            shared: {
                react: { singleton: true },
                "react-dom": { singleton: true }
            }
        })
    ]
};

export default config;
