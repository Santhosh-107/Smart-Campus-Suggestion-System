import React, { useState, useEffect } from "react";
import axiosWrapper from "../../utils/AxiosWrapper";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import toast, { Toaster } from "react-hot-toast";
import Loading from "../../components/Loading";

const ViewAttendance = () => {
  const [studentId, setStudentId] = useState("");
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getAttendancePercentage = async (id) => {
    if (!id) {
      toast.error("Please enter student ID");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axiosWrapper.get(
        `/attendance/percentage/${id}`
      );

      if (response.data.success) {
        setAttendance(response.data.data);
      } else {
        setError(response.data.message);
        toast.error(response.data.message);
      }
    } catch (err) {
      const message = err.response?.data?.message || "Failed to fetch attendance";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    getAttendancePercentage(studentId);
  };

  const getPercentageColor = (percentage) => {
    if (percentage >= 75) return "#10b981"; // green
    if (percentage >= 60) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <Toaster />
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Student Attendance
          </h1>

          <form onSubmit={handleSearch} className="flex gap-4 mb-6">
            <input
              type="text"
              placeholder="Enter Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Search
            </button>
          </form>

          {error && (
            <div className="text-red-600 text-center p-4 bg-red-50 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {attendance && (
          <div className="space-y-8">
            {/* Overall Attendance */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {attendance.studentName}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col items-center justify-center">
                  <div style={{ width: 150, height: 150 }}>
                    <CircularProgressbar
                      value={attendance.overallPercentage}
                      text={`${attendance.overallPercentage}%`}
                      styles={buildStyles({
                        rotation: 0.25,
                        strokeLinecap: "round",
                        textSize: "16px",
                        pathTransitionDuration: 0.5,
                        pathColor: getPercentageColor(
                          attendance.overallPercentage
                        ),
                        textColor: getPercentageColor(
                          attendance.overallPercentage
                        ),
                        trailColor: "#e5e7eb",
                        backgroundColor: "#3b82f6",
                      })}
                    />
                  </div>
                  <p className="mt-4 text-center text-gray-600">
                    Overall Attendance
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border-l-4 border-green-500">
                    <p className="text-sm text-gray-600">Present Classes</p>
                    <p className="text-2xl font-bold text-green-600">
                      {attendance.presentClasses}
                    </p>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border-l-4 border-red-500">
                    <p className="text-sm text-gray-600">Absent Classes</p>
                    <p className="text-2xl font-bold text-red-600">
                      {attendance.absentClasses}
                    </p>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg border-l-4 border-yellow-500">
                    <p className="text-sm text-gray-600">Leave Classes</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {attendance.leaveClasses}
                    </p>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm text-gray-600">Total Classes</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {attendance.totalClasses}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* By Subject Attendance */}
            {attendance.bySubject && attendance.bySubject.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Attendance by Subject
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {attendance.bySubject.map((subject) => (
                    <div
                      key={subject.subjectId}
                      className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition"
                    >
                      <div className="mb-4">
                        <h4 className="font-bold text-lg text-gray-800">
                          {subject.subjectName}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {subject.subjectCode}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div style={{ width: 80, height: 80 }}>
                          <CircularProgressbar
                            value={subject.percentage}
                            text={`${Math.round(subject.percentage)}%`}
                            styles={buildStyles({
                              rotation: 0.25,
                              strokeLinecap: "round",
                              textSize: "12px",
                              pathTransitionDuration: 0.5,
                              pathColor: getPercentageColor(subject.percentage),
                              textColor: getPercentageColor(subject.percentage),
                              trailColor: "#e5e7eb",
                            })}
                          />
                        </div>

                        <div className="text-sm space-y-1">
                          <p className="text-green-600">
                            <span className="font-semibold">Present:</span>{" "}
                            {subject.presentClasses}
                          </p>
                          <p className="text-red-600">
                            <span className="font-semibold">Absent:</span>{" "}
                            {subject.absentClasses}
                          </p>
                          <p className="text-yellow-600">
                            <span className="font-semibold">Leave:</span>{" "}
                            {subject.leaveClasses}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-semibold">Total:</span>{" "}
                            {subject.totalClasses}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewAttendance;
