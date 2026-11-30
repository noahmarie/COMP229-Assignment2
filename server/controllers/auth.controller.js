import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "./../../config/config.js";

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // role is NEVER taken from the request body, so nobody can sign up as admin
    const user = new User({ name, email, password });
    await user.save();
    return res.status(201).json({ message: "Successfully signed up!" });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }
    // Pull the first mongoose validation message if there is one
    const first = err.errors && Object.values(err.errors)[0];
    return res.status(400).json({ error: first ? first.message : err.message });
  }
};

const signin = async (req, res) => {
  try {
    let user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(401).json({ error: "User not found" });
    if (!user.authenticate(req.body.password)) {
      return res.status(401).send({ error: "Email and password don't match." });
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret, {
      expiresIn: "7d",
    });
    res.cookie("t", token, { maxAge: 7 * 24 * 60 * 60 * 1000 });
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(401).json({ error: "Could not sign in" });
  }
};

const signout = (req, res) => {
  res.clearCookie("t");
  return res.status(200).json({
    message: "signed out",
  });
};

// Verifies the JWT from the "Authorization: Bearer <token>" header -> req.auth
const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  requestProperty: "auth",
});

// Must run AFTER requireSignin. Looks the role up in the DB so a changed role
// takes effect immediately instead of waiting for the token to expire.
const requireAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth && req.auth._id);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    next();
  } catch (err) {
    return res.status(403).json({ error: "Admin access required" });
  }
};

const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && req.profile._id == req.auth._id;
  if (!authorized) {
    return res.status(403).json({
      error: "User is not authorized",
    });
  }
  next();
};

export default {
  signup,
  signin,
  signout,
  requireSignin,
  requireAdmin,
  hasAuthorization,
};
