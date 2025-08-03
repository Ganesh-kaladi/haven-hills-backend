const express = require("express");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const {
  getAllCabin,
  createCabin,
  deleteCabin,
  updateCabin,
  getCabin,
} = require("../controller/cabinController");
const {
  authentication,
  authorizationRoles,
} = require("../controller/authController");

const router = express.Router();

router.get("/", getAllCabin);
router.get("/:id", getCabin);

router.use(authentication, authorizationRoles("admin"));
router.post("/", upload.single("cabin__image"), createCabin);
router.route("/:id").patch(updateCabin).delete(deleteCabin);
module.exports = router;
