const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    cabin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cabin",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    start: {
      type: Date,
      required: true,
    },
    end: {
      type: Date,
      required: true,
    },
    checkOut: {
      type: Date,
      required: true,
    },
    accommodateGuestsCount: {
      type: Number,
      required: true,
    },
    specialNote: {
      type: String,
    },
    nights: {
      type: Number,
      required: true,
    },
    paymentSummary: {
      paymentID: {
        type: String,
        required: true,
      },
      orderID: {
        type: String,
        required: true,
      },
      cabinPrice: {
        type: Number,
        required: true,
      },
      subTotal: {
        type: Number,
        required: true,
      },
      taxesAndFee: {
        type: Number,
        required: true,
      },
      total: {
        type: Number,
        required: true,
      },
    },
    status: {
      type: String,
      enum: ["cancel", "confirmed"],
      default: "confirmed",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
