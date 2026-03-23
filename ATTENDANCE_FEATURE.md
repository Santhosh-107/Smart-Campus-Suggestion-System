# Attendance Feature Implementation Guide

## Overview
A complete student attendance tracking system has been added to the Smart Campus Suggestion System. This feature allows:
- Faculty to mark student attendance
- Students to view their attendance percentage
- Bulk attendance marking
- Attendance statistics by subject

## Files Created

### Backend Files

#### 1. **Attendance Model** - `backend/models/attendance.model.js`
- Stores attendance records with student, subject, date, and status
- Automatically indexes for fast queries
- Tracks who marked the attendance (markedBy)

#### 2. **Attendance Controller** - `backend/controllers/attendance.controller.js`
Provides the following functions:
- `markAttendanceController` - Mark individual attendance
- `bulkMarkAttendanceController` - Mark multiple students at once
- `getAttendancePercentageController` - Get attendance % for a student
- `getSubjectAttendanceController` - Get subject-wise attendance
- `getStudentAttendanceHistoryController` - Get attendance history

#### 3. **Attendance Routes** - `backend/routes/attendance.route.js`
API endpoints:
- `POST /api/attendance/mark` - Mark attendance for one student
- `POST /api/attendance/bulk` - Bulk mark attendance
- `GET /api/attendance/percentage/:studentId` - Get attendance percentage
- `GET /api/attendance/subject/:subjectId` - Get subject attendance
- `GET /api/attendance/history/:studentId` - Get attendance history

### Frontend Components

#### 1. **View Attendance** - `frontend/src/Screens/Student/ViewAttendance.jsx`
- Students can view their attendance percentage
- Shows overall and subject-wise attendance
- Visual progress indicators with color coding:
  - Green (≥75%)
  - Amber (60-74%)
  - Red (<60%)
- Statistics display: Present, Absent, Leave, Total classes

#### 2. **Mark Attendance** - `frontend/src/Screens/Faculty/MarkAttendance.jsx`
- Faculty can mark attendance for all students at once
- Features:
  - Select subject and date
  - Mark individual students or bulk operations
  - Quick actions: "Mark All Present" and "Mark All Absent"
  - Real-time counter showing present/absent/leave counts

## API Endpoints

### Mark Attendance
```
POST /api/attendance/mark
Body: {
  "studentId": "...",
  "subjectId": "...",
  "date": "2024-01-15",
  "status": "present|absent|leave",
  "remarks": "optional"
}
```

### Bulk Mark Attendance
```
POST /api/attendance/bulk
Body: {
  "records": [
    {
      "studentId": "...",
      "subjectId": "...",
      "date": "2024-01-15",
      "status": "present"
    },
    ...
  ]
}
```

### Get Attendance Percentage
```
GET /api/attendance/percentage/:studentId
Response: {
  "overallPercentage": 85.5,
  "bySubject": [...],
  "totalClasses": 20,
  "presentClasses": 17
}
```

### Get Subject Attendance
```
GET /api/attendance/subject/:subjectId?date=2024-01-15
```

### Get Attendance History
```
GET /api/attendance/history/:studentId?subjectId=...&limit=30
```

## How to Use

### For Students:
1. Navigate to Student dashboard
2. Click on "View Attendance"
3. Enter student ID or select from list
4. View attendance percentage and subject-wise breakdown

### For Faculty:
1. Navigate to Faculty dashboard
2. Click on "Mark Attendance"
3. Select subject and date
4. Click on student names to mark Present/Absent/Leave
5. Use "Mark All Present" or "Mark All Absent" for quick actions
6. Click "Submit Attendance" to save

## Status Values
- **present** - Student was present
- **absent** - Student was absent
- **leave** - Student was on approved leave

## Color Coding
- **Green** (≥75%) - Good attendance
- **Amber** (60-74%) - Medium attendance
- **Red** (<60%) - Poor attendance

## Dependencies Added
- `react-circular-progressbar` - For circular progress visualization

## Integration Points

The attendance feature integrates with:
- **Student Model** - References student details
- **Subject Model** - References subject details
- **Faculty Details** - Tracks who marked attendance
- **Authentication** - Uses auth middleware for protected routes

## Future Enhancements

Possible additions:
- Automated warnings for low attendance
- Parent notifications
- Import attendance from CSV
- PDF report generation
- Attendance analytics dashboard
- Approval workflow for leaves
- SMS/Email notifications
