const { hash } = require("bcrypt");
const mongoose = require("mongoose");

const cabinSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    image: [
      {
        url: {
          type: String,
        },
        cloudinaryID: {
          type: String,
        },
      },
    ],
    status: {
      type: String,
      enum: ["available", "booked", "maintenance"],
      default: "available",
    },
    rating: {
      type: Number,
      default: 4.5,
    },

    isPromoted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Cabin = mongoose.model("Cabin", cabinSchema);
module.exports = Cabin;
