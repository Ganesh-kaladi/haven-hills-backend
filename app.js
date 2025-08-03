const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const errorcontroller = require("./controller/errorController");
const AppError = require("./utils/appError");

const cabinRoutes = require("./routes/cabinRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const bookingRoutes = require("./routes/bookiongRoutes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.set("query parser", "extended");
app.use(morgan("tiny"));

app.use("/api/v1/cabin", cabinRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/booking", bookingRoutes);

app.all("/*all", async (req, res, next) => {
  next(
    new AppError(`bad request. we could not find the path '${req.path}'`, 400)
  );
});

app.use(errorcontroller);

module.exports = app;
