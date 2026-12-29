import path from "path";

const nextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  webpack(config) {
    config.resolve.alias["react-router-dom"] = path.resolve(
      process.cwd(),
      "src/lib/react-router-dom.js"
    );

    return config;
  },
};

export default nextConfig;
