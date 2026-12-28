import dotenv from "dotenv";
import { merge } from "webpack-merge";

dotenv.config({ path: ".env.production" });

const { default: commonConfig } = await import("./webpack.common.js");

const prodConfig = {
    mode: "production",
    output: {
        filename: "[name].[contenthash].js"
    }
};

export default merge(commonConfig, prodConfig);