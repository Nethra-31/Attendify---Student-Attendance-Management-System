
const Student = require("../models/Student");

// @desc    Get all students
// @route   GET /api/students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json(
      students.map((student) => ({
        id: student._id,
        name: student.name,
        email: student.email,
        rollNo: student.rollNo,
        department: student.department,
        year: student.year,
        isActive: student.isActive,
      }))
    );
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve students",
    });
  }
};

// @desc    Get one student
// @route   GET /api/students/:id
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      id: student._id,
      name: student.name,
      email: student.email,
      rollNo: student.rollNo,
      department: student.department,
      year: student.year,
      isActive: student.isActive,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid student ID",
    });
  }
};

// @desc    Add a student
// @route   POST /api/students
const addStudent = async (req, res) => {
  try {
    const { name, email, rollNo, department, year } = req.body;

    if (!name || !email || !rollNo || !department || year === undefined) {
      return res.status(400).json({
        message: "All student fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedRollNo = rollNo.trim();

    const existingStudent = await Student.findOne({
      $or: [
        { email: normalizedEmail },
        { rollNo: normalizedRollNo },
      ],
    });

    if (existingStudent) {
      return res.status(409).json({
        message: "Email or roll number already exists",
      });
    }

    const student = await Student.create({
      name: name.trim(),
      email: normalizedEmail,
      rollNo: normalizedRollNo,
      department: department.trim(),
      year: Number(year),
    });

    res.status(201).json({
      message: "Student added successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        rollNo: student.rollNo,
        department: student.department,
        year: student.year,
        isActive: student.isActive,
      },
    });
  } catch (error) {
    console.error("Add Student Error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email or roll number already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(500).json({
      message: "Unable to add student",
    });
  }
};

// @desc    Update student
// @route   PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    const { name, email, rollNo, department, year, isActive } = req.body;

    const updates = {};

    if (name !== undefined) updates.name = name.trim();
    if (email !== undefined) updates.email = email.trim().toLowerCase();
    if (rollNo !== undefined) updates.rollNo = rollNo.trim();
    if (department !== undefined) updates.department = department.trim();
    if (year !== undefined) updates.year = Number(year);
    if (isActive !== undefined) updates.isActive = isActive;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No student details provided for update",
      });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        rollNo: student.rollNo,
        department: student.department,
        year: student.year,
        isActive: student.isActive,
      },
    });
  } catch (error) {
    console.error("Update Student Error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email or roll number already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(400).json({
      message: "Unable to update student",
    });
  }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    // Prevent orphaned attendance records
    const Attendance = require("../models/Attendance");
    await Attendance.deleteMany({ student: student._id });

    await student.deleteOne();

    res.status(200).json({
      message: "Student and associated attendance records deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Unable to delete student",
    });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
};
