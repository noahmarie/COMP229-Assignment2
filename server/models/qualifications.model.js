import mongoose from "mongoose";

const QualificationSchema = new mongoose.Schema({
  title: String,
  institution: String,
  category: {
    type: String,
    enum: ["Program", "Certification", "Coursework"],
  },
  completion: Date,
  description: String,
  // kept from Assignment 2 so existing documents still match the schema
  firstname: String,
  lastname: String,
  email: String,
});

export default mongoose.model("Qualification", QualificationSchema);