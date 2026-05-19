const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const WasmPackPlugin = require('@wasm-tool/wasm-pack-plugin');

const distPath = path.resolve(__dirname, 'dist');

module.exports = {
    mode: 'production',
    devServer: {
        port: 8000,
    },
    entry: './bootstrap.js',
    output: {
        path: distPath,
        filename: 'yewchat.js',
        webassemblyModuleFilename: 'yewchat_bg.wasm',
    },
    plugins: [
        new CopyWebpackPlugin({
            patterns: [{ from: './static', to: distPath }],
        }),
        new WasmPackPlugin({
            crateDirectory: path.resolve(__dirname, "."),
            // Add this line if it isn't there:
            extraArgs: "--target bundler" 
        }),
    ],
    experiments: {
        asyncWebAssembly: false,
        syncWebAssembly: false,
    },
    module: {
        rules: [
        // Add this rule right here:
        {
            test: /\.wasm$/,
            type: "asset/resource",
        },
        // ... your other existing loaders/rules (like babel or ts) ...
        ],
    },
};
