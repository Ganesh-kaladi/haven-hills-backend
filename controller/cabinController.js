const Cabin = require("../model/cabin");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const uploadImage = require("../utils/uploadImage");
const ApiFeatures = require("../utils/ApiFeatures");

exports.getAllCabin = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Cabin.find(), req.query).filter().sort();
  const cabin = await features.query;
  res.status(200).json({
    status: "success",
    data: {
      cabin,
    },
  });
});

exports.getCabin = catchAsync(async (req, res, next) => {
  const cabin = await Cabin.findById(req.params.id);

  if (!cabin) {
    return next(new AppError(`can not find any document.`, 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      cabin,
    },
  });
});

exports.createCabin = catchAsync(async (req, res, next) => {
  const imageDetails = await uploadImage(req.file.buffer);
  let image = [];
  image.push({
    url: imageDetails.secure_url,
    cloudinaryID: imageDetails.public_id,
  });
  const { title, price, description, location, capacity } = req.body;

  const cabin = await Cabin.create({
    title,
    price,
    description,
    location,
    capacity,
    image,
  });

  res.status(200).json({
    status: "succes",
    data: {
      cabin,
    },
  });
});

exports.updateCabin = catchAsync(async (req, res, next) => {
  const cabin = await Cabin.findByIdAndUpdate(req.params.id, req.body, {
    runValidators: true,
    new: true,
  });
  res.status(200).json({
    status: "succes",
    data: {
      cabin,
    },
  });
});

exports.deleteCabin = catchAsync(async (req, res, next) => {
  const cabin = await Cabin.findByIdAndDelete(req.params.id);
  res.status(204).json({
    status: "succes",
    data: {
      cabin,
    },
  });
});
