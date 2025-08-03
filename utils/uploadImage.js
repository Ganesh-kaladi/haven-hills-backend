const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

module.exports = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "haven__hills", width: 520, height: 520, crop: "fill" },
      (error, result) => {
        if (error)
          return reject(new AppError(`cloudinary error ${error}`, 401));
        resolve(result);
      }
    );

    streamifier.createReadStream(file).pipe(stream);
  });
};
