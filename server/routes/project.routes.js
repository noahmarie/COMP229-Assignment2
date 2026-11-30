import express from "express";
import * as projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const { requireSignin, requireAdmin } = authCtrl;

router
  .route("/")
  .get(projectCtrl.list)
  .post(requireSignin, requireAdmin, projectCtrl.create)
  .delete(requireSignin, requireAdmin, projectCtrl.removeAll);

router
  .route("/:projectId")
  .get(projectCtrl.read)
  .put(requireSignin, requireAdmin, projectCtrl.update)
  .delete(requireSignin, requireAdmin, projectCtrl.remove);

router.param("projectId", projectCtrl.projectByID);

export default router;