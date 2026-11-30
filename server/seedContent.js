// One-time import of your existing Projects and Education text into MongoDB,
// so the pages look the same as before. Safe to re-run: it skips any
// collection that already has entries.
//   Run from the MyPortfolio folder:   node server/seedContent.js
import mongoose from "mongoose";
import config from "../config/config.js";
import Project from "./models/project.model.js";
import Qualification from "./models/qualifications.model.js";

const projects = [
  {
    title: "Paw Pals Animal Shelter Website",
    role: "Web Developer & Designer",
    outcome:
      "Designed and built a clean, accessible website for an animal shelter, helping highlight rescue, adoption initiatives and community engagement.",
    imageUrl: "/projects/pawpals.jpg",
  },
  {
    title: "Health Data Dashboard",
    role: "Creative Designer & Planner",
    outcome:
      "Designed and planned out a product that is patient-centred, designed to reduce miscommunication and improve consistency in healthcare management. It's purpose is to provide clear and accessible medical instructions, organize appointments, and track prescribed medications through reminders and visual summaries.",
    imageUrl: "/projects/dashboard.jpg",
  },
  {
    title: "ANCOP Event Leadership",
    role: "Student Leader & Volunteer",
    outcome:
      "Supported the construction of a community school centre, helped coordinate donation distribution and outreach in underserved areas to ensure fair access to essential resources. Built meaningful connections with children and families through structured programming at orphanages and community meal events.",
    imageUrl: "/projects/ancop.jpg",
  },
];

const qualifications = [
  {
    category: "Program",
    title: "Digital Health Engineering Technology",
    institution: "Centennial College",
    description: "Diploma Program • In Progress\nGPA: 4.166",
  },
  {
    category: "Certification",
    title: "SAS AI Foundations Knowledge Badge",
    completion: new Date("2026-04-01"),
  },
  {
    category: "Certification",
    title: "Implement a Responsible Generative AI Solution - Microsoft Foundry Badge",
    completion: new Date("2026-01-01"),
  },
  {
    category: "Certification",
    title: "Ethical Considerations in AI-Based Technologies in Education",
    completion: new Date("2025-12-01"),
  },
  {
    category: "Certification",
    title: "International Baccalaureate Certificate",
    completion: new Date("2025-05-01"),
  },
  ...[
    "Database Management (SQL)",
    "Python and C# Programming",
    "Web Development & UI Design",
    "Healthcare Information Systems",
    "Unix/Linux Operating Systems",
  ].map((title) => ({ category: "Coursework", title })),
];

async function seed() {
  const uri = config.mongoUri || process.env.MONGODB_URI;
  if (!uri) throw new Error("No Mongo connection string (config.mongoUri)");
  await mongoose.connect(uri);

  if (process.argv.includes("--reset")) {
    await Project.deleteMany({});
    await Qualification.deleteMany({});
    console.log("Cleared old projects and education entries");
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(projects);
    console.log(`Added ${projects.length} projects`);
  } else {
    console.log("Projects already has entries - skipped");
  }

  if ((await Qualification.countDocuments()) === 0) {
    await Qualification.insertMany(qualifications);
    console.log(`Added ${qualifications.length} education entries`);
  } else {
    console.log("Qualifications already has entries - skipped");
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
