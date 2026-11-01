import Contact from "../models/contact.model.js";

export const create = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    return res.status(200).json(contact);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const list = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const contactByID = async (req, res, next, id) => {
  try {
    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(400).json({
        error: "Contact not found",
      });
    }

    req.contact = contact;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve contact",
    });
  }
};

export const read = (req, res) => {
  return res.json(req.contact);
};

export const update = async (req, res) => {
  try {
    const contact = req.contact;

    Object.assign(contact, req.body);

    await contact.save();

    res.json(contact);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const remove = async (req, res) => {
  try {
    await req.contact.deleteOne();

    res.json({
      message: "Contact deleted successfully",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const removeAll = async (req, res) => {
  try {
    await Contact.deleteMany({});

    res.json({
      message: "All contacts deleted",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};