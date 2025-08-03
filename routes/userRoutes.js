const express = require("express");
const { createUser } = require("../controller/userController");
const {
  authentication,
  authorizationRoles,
} = require("../controller/authController");
// const multer = require("multer");
// const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.use(authentication, authorizationRoles("admin"));
router.route("/").post(createUser);

module.exports = router;
