const express = require("express");
const router = express.Router();
const {
  markAttendanceController,
  getAttendancePercentageController,
  getSubjectAttendanceController,
  getStudentAttendanceHistoryController,
  bulkMarkAttendanceController,
} = require("../controllers/attendance.controller");
const auth = require("../middlewares/auth.middleware");

// Mark attendance for a student
router.post("/mark", auth, markAttendanceController);

// Bulk mark attendance
router.post("/bulk", auth, bulkMarkAttendanceController);

// Get attendance percentage for a student
router.get("/percentage/:studentId", auth, getAttendancePercentageController);

// Get attendance history for a student
router.get("/history/:studentId", auth, getStudentAttendanceHistoryController);

// Get all students attendance for a subject
router.get("/subject/:subjectId", auth, getSubjectAttendanceController);

module.exports = router;
