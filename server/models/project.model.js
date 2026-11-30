import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: String,
  role: String,
  outcome: String,
  imageUrl: String,
  // kept from Assignment 2 so existing documents still match the schema
  firstname: String,
  lastname: String,
  email: String,
  completion: Date,
  description: String,
});

export default mongoose.model("Project", ProjectSchema);