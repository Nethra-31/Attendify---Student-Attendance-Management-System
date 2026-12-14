
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// Helper: Format attendance response for the frontend
const formatAttendance = (record) => ({
  id: record._id,
  student: {
    id: record.student._id,
    name: record.student.name,
    email: record.student.email,
    rollNo: record.student.rollNo,
    department: record.student.department,
    year: record.student.year,
  },
  date: record.date,
  status: record.status,
});

// @desc    Mark attendance
// @route   POST /api/attendance
const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;

    if (!studentId || !date || !status) {
      return res.status(400).json({
        message: "Student ID, date and status are required",
      });
    }

    const normalizedStatus = status.toUpperCase();

    if (!["PRESENT", "ABSENT", "LATE"].includes(normalizedStatus)) {
      return res.status(400).json({
        message: "Invalid attendance status",
      });
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        message: "Invalid attendance date",
      });
    }

    const startOfDay = new Date(parsedDate);
    startOfDay.setUTCHours(0, 0, 0, 0);

    const endOfDay = new Date(startOfDay);
    endOfDay.setUTCDate(endOfDay.getUTCDate() + 1);

    const student = await Student.findById(studentId);

    if (!student || !student.isActive) {
      return res.status(404).json({
        message: "Active student not found",
      });
    }

    const existingRecord = await Attendance.findOne({
      student: studentId,
      date: {
        $gte: startOfDay,
        $lt: endOfDay,
      },
    });

    if (existingRecord) {
      return res.status(409).json({
        message: "Attendance already marked for this student and date",
      });
    }

    const attendance = await Attendance.create({
      student: studentId,
      date: startOfDay,
      status: normalizedStatus,
    });

    const populatedRecord = await Attendance.findById(
      attendance._id
    ).populate("student");

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance: formatAttendance(populatedRecord),
    });
  } catch (error) {
    console.error("Mark Attendance Error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Attendance already exists for this date",
      });
    }

    res.status(400).json({
      message: "Unable to mark attendance",
    });
  }
};

// @desc    Get attendance by date
// @route   GET /api/attendance/date/:date
const getAttendanceByDate = async (req, res) => {
  try {
    const date = new Date(req.params.date);

    if (Number.isNaN(date.getTime())) {
      return res.status(400).json({
        message: "Invalid date format",
      });
    }

    const startOfDay = new Date(date);
    startOfDay.setUTCHours(0, 0, 0, 0);

    const endOfDay = new Date(startOfDay);
    endOfDay.setUTCDate(endOfDay.getUTCDate() + 1);

    const attendance = await Attendance.find({
      date: {
        $gte: startOfDay,
        $lt: endOfDay,
      },
    }).populate("student");

    res.status(200).json(
      attendance
        .filter((record) => record.student)
        .map(formatAttendance)
    );
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve attendance",
    });
  }
};

// @desc    Get attendance history of a student
// @route   GET /api/attendance/student/:id
const getStudentAttendance = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const attendance = await Attendance.find({
      student: student._id,
    })
      .populate("student")
      .sort({ date: -1 });

    res.status(200).json(attendance.map(formatAttendance));
  } catch (error) {
    res.status(400).json({
      message: "Unable to retrieve student attendance",
    });
  }
};

// @desc    Update attendance
// @route   PUT /api/attendance/:id
const updateAttendance = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: "Attendance status is required",
      });
    }

    const normalizedStatus = status.toUpperCase();

    if (!["PRESENT", "ABSENT", "LATE"].includes(normalizedStatus)) {
      return res.status(400).json({
        message: "Invalid attendance status",
      });
    }

    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      { status: normalizedStatus },
      { new: true, runValidators: true }
    ).populate("student");

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    res.status(200).json({
      message: "Attendance updated successfully",
      attendance: formatAttendance(attendance),
    });
  } catch (error) {
    res.status(400).json({
      message: "Unable to update attendance",
    });
  }
};

module.exports = {
  markAttendance,
  getAttendanceByDate,
  getStudentAttendance,
  updateAttendance,
};
