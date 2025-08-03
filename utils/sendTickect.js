const catchAsync = require("./catchAsync");
const { createCanvas, loadImage } = require("canvas");
const QRCode = require("qrcode");
const path = require("path");

const logoPath = path.join(__dirname, "../utils/assets/haven-logo.png");

module.exports = catchAsync(async (booking, res) => {
  const width = 640;
  const height = 400;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = "#d1dee0cb";
  ctx.fillRect(0, 0, width, height);

  const logo = await loadImage(logoPath);
  ctx.drawImage(logo, 180, 20, 40, 40);

  // Company Heading
  ctx.fillStyle = "#a38111ff"; // gold/yellow
  ctx.font = "bold 42px Arial";
  ctx.fillText("Haven Hills", 230, 55);

  // Subheading
  ctx.fillStyle = "#000000";
  ctx.font = "20px Arial";
  ctx.fillText("Booking Confirmation Ticket", 40, 90);

  // Ticket Details
  ctx.fillStyle = "#0e1922ff";
  ctx.font = "bold 16px Arial";
  ctx.fillText(`Booking ID`, 40, 120);
  ctx.fillText(`Name`, 40, 150);
  ctx.fillText(`Room`, 40, 180);
  ctx.fillText(`check in`, 40, 210);
  ctx.fillText(`check out`, 40, 240);
  ctx.fillText(`booked on`, 40, 270);

  ctx.fillStyle = "#0e0e0eff";
  ctx.font = "bold 16px Arial";
  ctx.fillText(`:`, 140, 120);
  ctx.fillText(`:`, 140, 150);
  ctx.fillText(`:`, 140, 180);
  ctx.fillText(`:`, 140, 210);
  ctx.fillText(`:`, 140, 240);
  ctx.fillText(`:`, 140, 270);

  ctx.fillStyle = "#2a2d30ff";
  ctx.fillText(`${booking._id}`, 160, 120);
  ctx.fillText(`${booking.user.firstName} ${booking.user.lastName}`, 160, 150);
  ctx.fillText(`${booking.cabin.title}`, 160, 180);
  ctx.fillText(`${new Date(booking.start).toDateString()} 03:00 PM`, 160, 210);
  ctx.fillText(
    `${new Date(booking.checkOut).toDateString()} 11:00 AM`,
    160,
    240
  );
  ctx.fillText(`${new Date(booking.createdAt).toLocaleString()}`, 160, 270);

  //  QR Code
  const qrData = `Booking:${booking._id}`;
  const qrImageUrl = await QRCode.toDataURL(qrData);
  const qrImage = await loadImage(qrImageUrl);
  ctx.drawImage(qrImage, 400, 80, 200, 200);

  ctx.fillStyle = "#201e18ff";
  ctx.font = "bold 24px Arial";
  ctx.fillText(`${booking.cabin.title}`, 450, 308);

  // Set headers
  res.setHeader("Content-Type", "image/png");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=ticket-${booking._id}.png`
  );

  canvas.createPNGStream().pipe(res);
});
