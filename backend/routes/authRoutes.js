
const express = require("express");

const {
  registerAdmin,
  loginAdmin,
} = require("../controllers/authController");

const router = express.Router();

// Protect admin registration with a secret key
router.post("/register", (req, res, next) => {
  const registrationKey = req.headers["x-admin-registration-key"];

  if (
    !process.env.ADMIN_REGISTRATION_KEY ||
    registrationKey !== process.env.ADMIN_REGISTRATION_KEY
  ) {
    return res.status(403).json({
      message: "Admin registration is not authorized",
    });
  }

  next();
}, registerAdmin);

// Admin login
router.post("/login", loginAdmin);

module.exports = router;
