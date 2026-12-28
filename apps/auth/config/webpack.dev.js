
import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";

const devConfig = {
    mode: "development",

    devtool: "eval-cheap-module-source-map",

    devServer: {
        port: 3001,
        historyApiFallback: true,
        hot: true,
        open: true,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin"
        }
    }
};

export default merge(commonConfig, devConfig);
