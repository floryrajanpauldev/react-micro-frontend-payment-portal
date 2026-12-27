
import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";

const prodConfig = {
    mode: "production",

    output: {
        filename: "[name].[contenthash].js"
    }
};

export default merge(commonConfig, prodConfig);
