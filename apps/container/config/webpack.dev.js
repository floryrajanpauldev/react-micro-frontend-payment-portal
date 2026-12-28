import dotenv from "dotenv";
import { merge } from "webpack-merge";

dotenv.config({ path: ".env.development" });

const { default: commonConfig } = await import("./webpack.common.js");

const devConfig = {
    mode: "development",
    devtool: "eval-cheap-module-source-map",
    devServer: {
        port: 3000,
        historyApiFallback: true,
        hot: true,
        open: true
    }
};

export default merge(commonConfig, devConfig);