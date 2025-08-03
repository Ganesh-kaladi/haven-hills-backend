const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      min: [8, "password has atleast 8 characters"],
      select: false,
    },
    confirmPassword: {
      type: String,
    },
    termsAndPrivacyPolicy: {
      type: Boolean,
      required: true,
    },
    contact: {
      type: Number,
      required: true,
    },
    profileImage: {
      url: { type: String },
      id: { type: String },
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    this.password = await bcrypt.hash(this.password, 12);
    next();
  } catch (err) {
    next(err);
  }
});

userSchema.methods.checkHashedPassword = async function (
  userInputPassword,
  dbpassword
) {
  return await bcrypt.compare(userInputPassword, dbpassword);
};

userSchema.virtual("bookings", {
  ref: "Booking",
  localField: "_id",
  foreignField: "user",
  count: true,
});

const User = mongoose.model("User", userSchema);

module.exports = User;
