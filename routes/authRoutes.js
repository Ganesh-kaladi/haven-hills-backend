const express = require("express");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const {
  signUp,
  login,
  authentication,
  getMe,
  updateMe,
  getUserBookings,
  getUserSingleBooking,
  validateSignUpFields,
} = require("../controller/authController");

const router = express.Router();

router.post("/sign-up", validateSignUpFields, signUp);
router.post("/login", login);

router.use(authentication);
router.get("/get-me", getMe);
router.patch("/update-me", upload.single("profile__pic"), updateMe);
router.route("/all-user-bookings").get(getUserBookings);
router.get("/single-booking/:bookID", getUserSingleBooking);

module.exports = router;
