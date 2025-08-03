const Booking = require("../model/bookingModel");
const Cabin = require("../model/cabin");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const sendTickect = require("../utils/sendTickect");

exports.getAllBookings = catchAsync(async (req, res, next) => {
  const booking = await Booking.find();
  res.status(200).json({
    status: "success",
    data: {
      booking,
    },
  });
});

exports.getBooking = catchAsync(async (req, res, next) => {
  const { cabinID } = req.params;
  const booking = await Booking.findById({ _id: cabinID });
  res.status(200).json({
    status: "success",
    data: {
      booking,
    },
  });
});

exports.createBooking = catchAsync(async (req, res, next) => {
  const { cabinID } = req.params;
  const user = req.uniqueID;
  const {
    start,
    end,
    accommodateGuestsCount,
    specialNote,
    nights,
    paymentSummary,
  } = req.body;

  const { orderID, paymentID, cabinPrice, subTotal, total, taxesAndFee } =
    paymentSummary;

  const checkOutDay = new Date(end);
  const checkOut = new Date(checkOutDay);
  checkOut.setDate(checkOut.getDate() + 1);

  const booking = await Booking.create({
    cabin: cabinID,
    user: user,
    start,
    end,
    checkOut: checkOut,
    accommodateGuestsCount,
    specialNote,
    nights,
    paymentSummary: {
      orderID,
      paymentID,
      cabinPrice,
      subTotal,
      total,
      taxesAndFee,
    },
  });

  res.status(200).json({
    status: "success",
    data: {
      booking,
    },
  });
});

exports.checkAvailableDates = catchAsync(async (req, res, next) => {
  const { start, end } = req.query;
  const { cabinID } = req.params;

  const startDate = new Date(start);
  startDate.setDate(startDate.getDate() - 2);
  const endDate = new Date(end);
  endDate.setDate(endDate.getDate() + 2);

  const bookings = await Booking.find({
    cabin: cabinID,
    start: { $lte: endDate },
    end: { $gte: startDate },
  })
    .sort({ startDate: 1 })
    .select("start end");

  res.status(200).json({
    status: "success",
    data: {
      bookings,
    },
  });
});

exports.downLoadTicket = catchAsync(async (req, res, next) => {
  const { bookingID } = req.params;
  const booking = await Booking.findById({ _id: bookingID })
    .populate({
      path: "user",
      select: "firstName lastName",
    })
    .populate({
      path: "cabin",
      select: "title",
    });

  if (!booking) {
    return next(new AppError(`can not find any document.`, 404));
  }

  sendTickect(booking, res);
});

exports.checkDatesForBooking = catchAsync(async (req, res, next) => {
  const { start, end } = req.body;
  const { cabinID } = req.params;

  const startDate = new Date(start);
  startDate.setDate(startDate.getDate() - 1);
  const endDate = new Date(end);

  const bookings = await Booking.find({
    cabin: cabinID,
    start: { $lte: endDate },
    end: { $gte: startDate },
  });

  startDate.setDate(startDate.getDate() + 1);

  if (bookings.length > 0) {
    next(
      new AppError(
        `cabins are not avilable from '${startDate.toDateString()}' to '${endDate.toDateString()}'`,
        400
      )
    );
  }
  next();
});

exports.checkGuestsCount = catchAsync(async (req, res, next) => {
  const { cabinID } = req.params;
  const { accommodateGuestsCount } = req.body;
  const cabin = await Cabin.findOne({ _id: cabinID });
  if (accommodateGuestsCount > cabin.capacity) {
    next(
      new AppError(
        `${cabin.title} has maximum guests are ${cabin.capacity} `,
        400
      )
    );
  }

  next();
});
