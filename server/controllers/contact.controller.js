import Contact from "../models/contact.model.js";
import makeCrud from "./crud.factory.js";

const c = makeCrud(Contact, "Contact");

export const list = c.list;
export const create = c.create;
export const read = c.read;
export const update = c.update;
export const remove = c.remove;
export const removeAll = c.removeAll;
export const contactByID = c.byId;
