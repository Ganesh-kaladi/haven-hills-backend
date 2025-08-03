const express = require("express");
const {
  createPaymentOrder,
  verifyPayment,
} = require("../controller/paymentController");
const { authentication } = require("../controller/authController");
const {
  checkDatesForBooking,
  checkGuestsCount,
} = require("../controller/bookingController");

const router = express.Router();

router.use(authentication);
router.post(
  "/create-payment-order/:cabinID",
  checkGuestsCount,
  checkDatesForBooking,
  createPaymentOrder
);
router.post("/verify-payment", verifyPayment);

module.exports = router;
