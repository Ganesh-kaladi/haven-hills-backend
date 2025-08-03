module.exports = (err, req, res, next) => {
  res.status(400).json({
    status: "fail",
    message: {
      err: err.message,
      errName: err.name,
      errr: err,
    },
  });
};
