// Creates (or repairs) the hardcoded admin account in MongoDB.
// Run once from the MyPortfolio folder:   node server/seedAdmin.js
import mongoose from "mongoose";
import config from "../config/config.js";
import User from "./models/user.model.js";

const ADMIN = {
  name: "Portfolio Admin",
  email: "admin@portfolio.com",
  password: "Admin123!",
};

const uri = config.mongoUri || process.env.MONGODB_URI;

async function seed() {
  if (!uri) throw new Error("No Mongo connection string (config.mongoUri)");
  await mongoose.connect(uri);

  let admin = await User.findOne({ email: ADMIN.email });
  if (!admin) admin = new User({ name: ADMIN.name, email: ADMIN.email });
  admin.password = ADMIN.password; // hashed by the model's virtual setter
  admin.role = "admin";
  await admin.save();

  console.log(`Admin ready -> ${ADMIN.email} / ${ADMIN.password}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
