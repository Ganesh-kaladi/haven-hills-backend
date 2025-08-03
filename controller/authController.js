const User = require("../model/user");
const Booking = require("../model/bookingModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken");
const uploadImage = require("../utils/uploadImage");

const sendJWT = function (id) {
  return jwt.sign({ id }, process.env.JWT_KEY, {
    expiresIn: 60 * 60 * 24 * 10,
    // expiresIn: 5,
  });
};

exports.authentication = catchAsync(async (req, res, next) => {
  if (!req.headers.authorization) {
    return next(new AppError("user is not logged in account", 400));
  }
  const token = req.headers.authorization.split(" ");
  const decode = await jwt.verify(token[1], process.env.JWT_KEY);
  const user = await User.findById({ _id: decode.id });
  req.uniqueID = user._id;
  req.userRole = user.role;

  next();
});

exports.authorizationRoles = (roles) => {
  return (req, res, next) => {
    if (req.userRole !== roles) {
      return next(
        new AppError("you don't have permission for this action", 404)
      );
    }
  };
};

exports.validateSignUpFields = catchAsync(async (req, res, next) => {
  const { email, termsAndPrivacyPolicy } = req.body;

  const user = await User.findOne({ email });
  if (user) {
    return next(new AppError(`email already registered.`, 404));
  }
  next();
});

exports.signUp = catchAsync(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    password,
    termsAndPrivacyPolicy,
    contact,
  } = req.body;

  const user = await User.create({
    firstName,
    lastName,
    password,
    email,
    termsAndPrivacyPolicy,
    contact,
  });
  const token = await sendJWT(user._id);
  res.status(200).json({
    status: "success",
    data: {
      token,
      user,
    },
  });
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new AppError("please provide email and password."));
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.checkHashedPassword(password, user.password))) {
    return next(new AppError("user and password are incorrect."));
  }
  const token = await sendJWT(user._id);
  res.status(200).json({
    status: "success",
    data: {
      token,
    },
  });
});

exports.getMe = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ _id: req.uniqueID })
    .select("-termsAndPrivacyPolicy -role")
    .populate({ path: "bookings" });
  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

exports.updateMe = catchAsync(async (req, res, next) => {
  if (req.file) {
    const uploadResult = await uploadImage(req.file.buffer);
    req.body.profileImage = {
      url: uploadResult.secure_url,
      id: uploadResult.public_id,
    };
  }

  const user = await User.findByIdAndUpdate({ _id: req.uniqueID }, req.body, {
    runValidators: true,
    new: true,
  });

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

exports.getUserBookings = catchAsync(async (req, res, next) => {
  const booking = await Booking.find({ user: req.uniqueID })
    .populate({
      path: "user",
      select: "firstName lastName email",
    })
    .populate({
      path: "cabin",
      select: "title",
    })
    .sort("-createdAt");

  res.status(200).json({
    status: "success",
    data: {
      booking,
    },
  });
});

exports.getUserSingleBooking = catchAsync(async (req, res, next) => {
  const { bookID } = req.params;
  const booking = await Booking.findById({ _id: bookID })
    .populate({
      path: "user",
      select: "firstName lastName email",
    })
    .populate({
      path: "cabin",
      select: "title image description location",
    });

  res.status(200).json({
    status: "success",
    data: {
      booking,
    },
  });
});
