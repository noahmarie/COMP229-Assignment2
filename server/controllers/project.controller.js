import Project from "../models/project.model.js";

export const create = async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();

    return res.status(200).json(project);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const list = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const projectByID = async (req, res, next, id) => {
  try {
    const project = await Project.findById(id);

    if (!project) {
      return res.status(400).json({
        error: "Project not found",
      });
    }

    req.project = project;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve project",
    });
  }
};

export const read = (req, res) => {
  return res.json(req.project);
};

export const update = async (req, res) => {
  try {
    const project = req.project;

    Object.assign(project, req.body);

    await project.save();

    res.json(project);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const remove = async (req, res) => {
  try {
    await req.project.deleteOne();

    res.json({
      message: "Project deleted successfully",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const removeAll = async (req, res) => {
  try {
    await Project.deleteMany({});

    res.json({
      message: "All projects deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};