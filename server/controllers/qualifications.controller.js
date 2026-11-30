import Qualification from "../models/qualifications.model.js";
import makeCrud from "./crud.factory.js";

const c = makeCrud(Qualification, "Qualification");

export const list = c.list;
export const create = c.create;
export const read = c.read;
export const update = c.update;
export const remove = c.remove;
export const removeAll = c.removeAll;
export const qualificationByID = c.byId;
