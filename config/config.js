import dotenv from "dotenv";
import { fileURLToPath } from "url";

// loads MyPortfolio/.env no matter which folder the server is started from
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key",
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio",
};

export default config;