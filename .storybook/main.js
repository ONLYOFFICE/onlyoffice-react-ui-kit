/*
 * (c) Copyright Ascensio System SIA 2026
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

const path = require("path");

/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
  webpackFinal: async (config) => {
    // Storybook and React are installed in .storybook/, not at the kit's root, so the
    // stories in ../src resolve them from here too.
    const own = path.join(__dirname, "node_modules");
    config.resolve.modules = [...(config.resolve.modules ?? ["node_modules"]), own];
    config.resolveLoader = {
      ...config.resolveLoader,
      modules: [...(config.resolveLoader?.modules ?? ["node_modules"]), own],
    };

    config.resolve.alias = {
      ...config.resolve.alias,
      // One React for Storybook and the stories: npm also installs react at the kit's
      // root as html-react-parser's peer, and two copies break hooks.
      react: path.join(own, "react"),
      "react-dom": path.join(own, "react-dom"),
      "next/router": "next-router-mock",
    };

    config.module.rules.push({
      test: /\.(js|jsx)$/,
      exclude: /node_modules/,
      use: {
        loader: "babel-loader",
        options: {
          presets: ["@babel/preset-env", "@babel/preset-react"],
        },
      },
    });

    config.module.rules.push({
      test: /\.scss$/,
      use: ["style-loader", "css-loader", "sass-loader"],
    });

    return config;
  },
};

module.exports = config;
