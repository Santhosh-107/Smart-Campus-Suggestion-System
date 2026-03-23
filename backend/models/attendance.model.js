const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentDetail",
      required: true,
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent", "leave"],
      required: true,
    },
    remarks: {
      type: String,
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FacultyDetail",
    },
  },
  { timestamps: true }
);

// Index for faster queries
attendanceSchema.index({ studentId: 1, subjectId: 1, date: 1 });
attendanceSchema.index({ studentId: 1, subjectId: 1 });

const Attendance = mongoose.model("Attendance", attendanceSchema);

module.exports = Attendance;
