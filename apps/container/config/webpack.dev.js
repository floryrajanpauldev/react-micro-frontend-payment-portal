
import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";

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
