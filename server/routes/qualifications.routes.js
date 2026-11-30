import express from "express";
import * as qualCtrl from "../controllers/qualifications.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const { requireSignin, requireAdmin } = authCtrl;

router
  .route("/")
  .get(qualCtrl.list)
  .post(requireSignin, requireAdmin, qualCtrl.create)
  .delete(requireSignin, requireAdmin, qualCtrl.removeAll);

router
  .route("/:qualificationId")
  .get(qualCtrl.read)
  .put(requireSignin, requireAdmin, qualCtrl.update)
  .delete(requireSignin, requireAdmin, qualCtrl.remove);

router.param("qualificationId", qualCtrl.qualificationByID);

export default router;