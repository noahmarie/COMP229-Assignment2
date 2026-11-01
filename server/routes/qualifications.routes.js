import express from "express";
import * as qualificationCtrl from "../controllers/qualification.controller.js";

const router = express.Router();

router.route("/")
  .get(qualificationCtrl.list)
  .post(qualificationCtrl.create)
  .delete(qualificationCtrl.removeAll);

router.route("/:qualificationId")
  .get(qualificationCtrl.read)
  .put(qualificationCtrl.update)
  .delete(qualificationCtrl.remove);

router.param(
  "qualificationId",
  qualificationCtrl.qualificationByID
);

export default router;