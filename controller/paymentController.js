const User = require("../model/user");
const Cabin = require("../model/cabin");
const catchAsync = require("../utils/catchAsync");
const razorpay = require("../utils/razorpay");
const crypto = require("crypto");

exports.createPaymentOrder = catchAsync(async (req, res, next) => {
  const { amount, currency } = req.body;
  const options = {
    amount,
    currency,
    receipt: `receipt_${Date.now()}`,
  };

  const paymentOrder = await razorpay.orders.create(options);
  res.json({
    status: "success",
    paymentOrder,
  });
});

exports.verifyPayment = catchAsync(async (req, res, next) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign.toString())
    .digest("hex");

  if (expectedSign === razorpay_signature) {
    res.json({ success: true, message: "Payment verified successfully" });
  } else {
    res
      .status(400)
      .json({ success: false, message: "Payment verification failed" });
  }
});
