const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const app = require("./app");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;

const DB_URL = process.env.DB_URL;
const DB_PASSWORD = process.env.DB_PASSWORD;

const DB = DB_URL.replace("<db_password>", DB_PASSWORD);

// mongoDB
mongoose
  .connect(DB)
  .then(() => {
    console.log(`DB conencted...`);
  })
  .catch((err) => {
    console.log(`💥BD ${err}`);
  });

// cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

app.listen(5235, () => console.log(`server started at 5235`));
