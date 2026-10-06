const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = (env, argv) => {
    const isProduction = argv.mode === "production";

    return {
        entry: "./src/js/app.js",

        output: {
            filename: "bundle.js",
            path: path.resolve(__dirname, "dist"),
            clean: true
        },

        module: {
            rules: [
                {
                    test: /\.js$/,
                    exclude: /node_modules/,
                    use: {
                        loader: "babel-loader"
                    }
                },

                {
                    test: /\.scss$/,
                    use: [
                        MiniCssExtractPlugin.loader,
                        "css-loader",
                        "sass-loader"
                    ]
                }
            ]
        },

        plugins: [
            new HtmlWebpackPlugin({
                template: "./src/index.html"
            }),

            new MiniCssExtractPlugin({
                filename: "styles.css"
            })
        ],

        optimization: {
            minimize: isProduction,
            minimizer: [
                "...",
                new CssMinimizerPlugin()
            ]
        },

        devServer: {
            static: {
                directory: path.resolve(__dirname, "dist")
            },

            open: true,
            hot: true,
            port: 8080
        }
    };
};