import express from "express";
import * as contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const { requireSignin, requireAdmin } = authCtrl;

// POST is public (it is the "contact me" form on the site).
// Reading needs a signed-in user; changing/deleting needs the admin.
router
  .route("/")
  .get(requireSignin, contactCtrl.list)
  .post(contactCtrl.create)
  .delete(requireSignin, requireAdmin, contactCtrl.removeAll);

router
  .route("/:contactId")
  .get(requireSignin, contactCtrl.read)
  .put(requireSignin, requireAdmin, contactCtrl.update)
  .delete(requireSignin, requireAdmin, contactCtrl.remove);

router.param("contactId", contactCtrl.contactByID);

export default router;
