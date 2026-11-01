import Qualification from "../models/qualifications.model.js";

export const create = async (req, res) => {
  try {
    const qualification = new Qualification(req.body);
    await qualification.save();

    return res.status(200).json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const list = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    res.json(qualifications);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const qualificationByID = async (req, res, next, id) => {
  try {
    const qualification = await Qualification.findById(id);

    if (!qualification) {
      return res.status(400).json({
        error: "Qualification not found",
      });
    }

    req.qualification = qualification;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve qualification",
    });
  }
};

export const read = (req, res) => {
  return res.json(req.qualification);
};

export const update = async (req, res) => {
  try {
    const qualification = req.qualification;

    Object.assign(qualification, req.body);

    await qualification.save();

    res.json(qualification);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const remove = async (req, res) => {
  try {
    await req.qualification.deleteOne();

    res.json({
      message: "Qualification deleted successfully",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const removeAll = async (req, res) => {
  try {
    await Qualification.deleteMany({});

    res.json({
      message: "All qualifications deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};