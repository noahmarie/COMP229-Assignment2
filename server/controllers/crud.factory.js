import mongoose from "mongoose";

export default function makeCrud(Model, label) {
  const fail = (res, err, code = 400) => {
    const first = err.errors && Object.values(err.errors)[0];
    return res.status(code).json({ error: first ? first.message : err.message });
  };

  return {
    list: async (req, res) => {
      try {
        res.json(await Model.find().sort({ _id: -1 }));
      } catch (err) {
        fail(res, err);
      }
    },

    create: async (req, res) => {
      try {
        const { _id, __v, ...data } = req.body;
        const doc = await Model.create(data);
        res.status(201).json(doc);
      } catch (err) {
        fail(res, err);
      }
    },

    byId: async (req, res, next, id) => {
      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ error: "Invalid id" });
      }
      try {
        const doc = await Model.findById(id);
        if (!doc) return res.status(404).json({ error: `${label} not found` });
        req.doc = doc;
        next();
      } catch (err) {
        fail(res, err);
      }
    },

    read: (req, res) => res.json(req.doc),

    update: async (req, res) => {
      try {
        const { _id, __v, ...data } = req.body;
        req.doc.set(data);
        await req.doc.save();
        res.json(req.doc);
      } catch (err) {
        fail(res, err);
      }
    },

    remove: async (req, res) => {
      try {
        await req.doc.deleteOne();
        res.json({ message: `${label} deleted` });
      } catch (err) {
        fail(res, err);
      }
    },

    removeAll: async (req, res) => {
      try {
        const result = await Model.deleteMany({});
        res.json({ message: `${result.deletedCount} ${label}(s) deleted` });
      } catch (err) {
        fail(res, err);
      }
    },
  };
}