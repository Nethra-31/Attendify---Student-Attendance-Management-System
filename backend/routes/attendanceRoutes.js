
const express = require("express");

const {
  markAttendance,
  getAttendanceByDate,
  getStudentAttendance,
  updateAttendance,
} = require("../controllers/attendanceController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all attendance routes
router.use(protect);

router.post("/", markAttendance);

router.get("/date/:date", getAttendanceByDate);

router.get("/student/:id", getStudentAttendance);

router.put("/:id", updateAttendance);

module.exports = router;
