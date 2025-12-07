// Load environment variables from .env file
require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/liquorDB",
  JWT_SECRET: process.env.JWT_SECRET || "default_jwt_secret"
};
