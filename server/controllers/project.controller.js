import Project from "../models/project.model.js";
import makeCrud from "./crud.factory.js";

const c = makeCrud(Project, "Project");

export const list = c.list;
export const create = c.create;
export const read = c.read;
export const update = c.update;
export const remove = c.remove;
export const removeAll = c.removeAll;
export const projectByID = c.byId;
