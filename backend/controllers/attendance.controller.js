const Attendance = require("../models/attendance.model");
const StudentDetails = require("../models/details/student-details.model");
const Subject = require("../models/subject.model");
const ApiResponse = require("../utils/ApiResponse");

// Mark attendance
const markAttendanceController = async (req, res) => {
  try {
    const { studentId, subjectId, date, status, remarks } = req.body;

    if (!studentId || !subjectId || !date || !status) {
      return ApiResponse.badRequest(
        "Student ID, Subject ID, Date, and Status are required"
      ).send(res);
    }

    if (!["present", "absent", "leave"].includes(status)) {
      return ApiResponse.badRequest("Invalid status value").send(res);
    }

    // Check if student exists
    const student = await StudentDetails.findById(studentId);
    if (!student) {
      return ApiResponse.notFound("Student not found").send(res);
    }

    // Check if subject exists
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return ApiResponse.notFound("Subject not found").send(res);
    }

    // Check if attendance already exists for this date
    const existingAttendance = await Attendance.findOne({
      studentId,
      subjectId,
      date: new Date(date),
    });

    if (existingAttendance) {
      // Update existing record
      existingAttendance.status = status;
      existingAttendance.remarks = remarks || existingAttendance.remarks;
      existingAttendance.markedBy = req.userId;
      await existingAttendance.save();
      return ApiResponse.success(
        existingAttendance,
        "Attendance updated successfully"
      ).send(res);
    }

    // Create new attendance record
    const attendance = await Attendance.create({
      studentId,
      subjectId,
      date: new Date(date),
      status,
      remarks,
      markedBy: req.userId,
    });

    const populatedAttendance = await Attendance.findById(attendance._id)
      .populate("studentId", "firstName lastName enrollmentNo")
      .populate("subjectId", "name code");

    return ApiResponse.created(
      populatedAttendance,
      "Attendance marked successfully"
    ).send(res);
  } catch (error) {
    console.error("Mark Attendance Error: ", error);
    return ApiResponse.internalServerError(error.message).send(res);
  }
};

// Get attendance percentage for a student
const getAttendancePercentageController = async (req, res) => {
  try {
    const { studentId } = req.params;

    const student = await StudentDetails.findById(studentId);
    if (!student) {
      return ApiResponse.notFound("Student not found").send(res);
    }

    // Get all attendance records for the student
    const attendanceRecords = await Attendance.find({ studentId })
      .populate("subjectId", "name code")
      .sort({ date: -1 });

    if (attendanceRecords.length === 0) {
      return ApiResponse.success(
        {
          studentId,
          overallPercentage: 0,
          bySubject: [],
          totalClasses: 0,
          presentClasses: 0,
        },
        "No attendance records found"
      ).send(res);
    }

    // Calculate overall percentage
    const presentCount = attendanceRecords.filter(
      (r) => r.status === "present"
    ).length;
    const overallPercentage =
      (presentCount / attendanceRecords.length) * 100;

    // Calculate percentage by subject
    const bySubject = {};
    attendanceRecords.forEach((record) => {
      const subjectId = record.subjectId._id.toString();
      if (!bySubject[subjectId]) {
        bySubject[subjectId] = {
          subjectId: record.subjectId._id,
          subjectName: record.subjectId.name,
          subjectCode: record.subjectId.code,
          totalClasses: 0,
          presentClasses: 0,
          absentClasses: 0,
          leaveClasses: 0,
          percentage: 0,
        };
      }
      bySubject[subjectId].totalClasses++;
      if (record.status === "present") {
        bySubject[subjectId].presentClasses++;
      } else if (record.status === "absent") {
        bySubject[subjectId].absentClasses++;
      } else if (record.status === "leave") {
        bySubject[subjectId].leaveClasses++;
      }
      bySubject[subjectId].percentage =
        (bySubject[subjectId].presentClasses / bySubject[subjectId].totalClasses) *
        100;
    });

    return ApiResponse.success(
      {
        studentId,
        studentName: `${student.firstName} ${student.lastName}`,
        overallPercentage: Math.round(overallPercentage * 100) / 100,
        bySubject: Object.values(bySubject),
        totalClasses: attendanceRecords.length,
        presentClasses: presentCount,
        absentClasses: attendanceRecords.filter(
          (r) => r.status === "absent"
        ).length,
        leaveClasses: attendanceRecords.filter(
          (r) => r.status === "leave"
        ).length,
      },
      "Attendance retrieved successfully"
    ).send(res);
  } catch (error) {
    console.error("Get Attendance Percentage Error: ", error);
    return ApiResponse.internalServerError(error.message).send(res);
  }
};

// Get all students attendance for a subject
const getSubjectAttendanceController = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const { date } = req.query;

    let query = { subjectId };
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }

    const attendanceRecords = await Attendance.find(query)
      .populate("studentId", "firstName lastName enrollmentNo")
      .populate("subjectId", "name code")
      .sort({ date: -1 });

    if (attendanceRecords.length === 0) {
      return ApiResponse.notFound("No attendance records found").send(res);
    }

    return ApiResponse.success(attendanceRecords, "Records retrieved successfully").send(res);
  } catch (error) {
    console.error("Get Subject Attendance Error: ", error);
    return ApiResponse.internalServerError(error.message).send(res);
  }
};

// Get student's attendance history
const getStudentAttendanceHistoryController = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { subjectId, limit = 30 } = req.query;

    const student = await StudentDetails.findById(studentId);
    if (!student) {
      return ApiResponse.notFound("Student not found").send(res);
    }

    let query = { studentId };
    if (subjectId) {
      query.subjectId = subjectId;
    }

    const attendanceRecords = await Attendance.find(query)
      .populate("subjectId", "name code")
      .populate("markedBy", "firstName lastName")
      .sort({ date: -1 })
      .limit(parseInt(limit));

    return ApiResponse.success(attendanceRecords, "History retrieved successfully").send(res);
  } catch (error) {
    console.error("Get Attendance History Error: ", error);
    return ApiResponse.internalServerError(error.message).send(res);
  }
};

// Bulk mark attendance
const bulkMarkAttendanceController = async (req, res) => {
  try {
    const { records } = req.body;

    if (!Array.isArray(records) || records.length === 0) {
      return ApiResponse.badRequest("Attendance records array is required").send(res);
    }

    const createdRecords = [];
    const errors = [];

    for (const record of records) {
      try {
        const { studentId, subjectId, date, status, remarks } = record;

        if (!studentId || !subjectId || !date || !status) {
          errors.push(`Missing required fields in record`);
          continue;
        }

        const existingAttendance = await Attendance.findOne({
          studentId,
          subjectId,
          date: new Date(date),
        });

        if (existingAttendance) {
          existingAttendance.status = status;
          existingAttendance.remarks = remarks;
          existingAttendance.markedBy = req.userId;
          await existingAttendance.save();
          createdRecords.push(existingAttendance);
        } else {
          const attendance = await Attendance.create({
            studentId,
            subjectId,
            date: new Date(date),
            status,
            remarks,
            markedBy: req.userId,
          });
          createdRecords.push(attendance);
        }
      } catch (err) {
        errors.push(err.message);
      }
    }

    return ApiResponse.success(
      { created: createdRecords.length, errors },
      "Bulk attendance marked"
    ).send(res);
  } catch (error) {
    console.error("Bulk Mark Attendance Error: ", error);
    return ApiResponse.internalServerError(error.message).send(res);
  }
};

module.exports = {
  markAttendanceController,
  getAttendancePercentageController,
  getSubjectAttendanceController,
  getStudentAttendanceHistoryController,
  bulkMarkAttendanceController,
};
