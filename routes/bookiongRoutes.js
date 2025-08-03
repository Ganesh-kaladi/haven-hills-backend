const express = require("express");
const {
  getAllBookings,
  createBooking,
  getBooking,
  checkAvailableDates,
  downLoadTicket,
} = require("../controller/bookingController");
const {
  authentication,
  authorizationRoles,
} = require("../controller/authController");

const router = express.Router();

router.get("/check-available/:cabinID", checkAvailableDates);

router.use(authentication);
router.route("/:cabinID").post(createBooking).get(getBooking);
router.get("/download-ticket/:bookingID", downLoadTicket);

router.use(authentication, authorizationRoles("admin"));
router.get("/", getAllBookings);

module.exports = router;
