import React, { useState, useEffect } from "react";
import axiosWrapper from "../../utils/AxiosWrapper";
import toast, { Toaster } from "react-hot-toast";
import Loading from "../../components/Loading";
import { FiCheck, FiX, FiDownload } from "react-icons/fi";

const MarkAttendance = () => {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await axiosWrapper.get("/subject");
      if (response.data.success) {
        setSubjects(response.data.data);
      }
    } catch (error) {
      toast.error("Failed to fetch subjects");
    }
  };

  const fetchStudents = async (subjectId) => {
    if (!subjectId) return;
    setLoading(true);

    try {
      const response = await axiosWrapper.get("/student");
      if (response.data.success) {
        setStudents(response.data.data);
        // Initialize attendance with all absent
        const initialAttendance = {};
        response.data.data.forEach((student) => {
          initialAttendance[student._id] = "absent";
        });
        setAttendance(initialAttendance);
      }
    } catch (error) {
      toast.error("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  const handleSubjectChange = (e) => {
    const subjectId = e.target.value;
    setSelectedSubject(subjectId);
    fetchStudents(subjectId);
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSubject) {
      toast.error("Please select a subject");
      return;
    }

    setSubmitting(true);

    try {
      const records = students
        .map((student) => ({
          studentId: student._id,
          subjectId: selectedSubject,
          date: selectedDate,
          status: attendance[student._id] || "absent",
        }))
        .filter((record) => record.status);

      const response = await axiosWrapper.post("/attendance/bulk", {
        records,
      });

      if (response.data.success) {
        toast.success(
          `Attendance marked for ${response.data.data.created} students`
        );
        // Reset form
        setAttendance({});
        setSelectedSubject("");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to mark attendance");
    } finally {
      setSubmitting(false);
    }
  };

  const markAllPresent = () => {
    const newAttendance = {};
    students.forEach((student) => {
      newAttendance[student._id] = "present";
    });
    setAttendance(newAttendance);
    toast.success("All marked as present");
  };

  const markAllAbsent = () => {
    const newAttendance = {};
    students.forEach((student) => {
      newAttendance[student._id] = "absent";
    });
    setAttendance(newAttendance);
    toast.success("All marked as absent");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <Toaster />
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Mark Student Attendance
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Subject *
                </label>
                <select
                  value={selectedSubject}
                  onChange={handleSubjectChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Choose a subject</option>
                  {subjects.map((subject) => (
                    <option key={subject._id} value={subject._id}>
                      {subject.name} ({subject.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={submitting || !selectedSubject}
                  className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Submit Attendance"}
                </button>
              </div>
            </div>
          </form>

          {selectedSubject && students.length > 0 && (
            <div className="mt-6 flex gap-2">
              <button
                onClick={markAllPresent}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                <FiCheck /> Mark All Present
              </button>
              <button
                onClick={markAllAbsent}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                <FiX /> Mark All Absent
              </button>
            </div>
          )}
        </div>

        {loading && <Loading />}

        {selectedSubject && students.length > 0 && !loading && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Enrollment No.
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Name
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {students.map((student) => (
                    <tr key={student._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {student.enrollmentNo}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {student.firstName} {student.lastName}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleAttendanceChange(student._id, "present")
                            }
                            className={`px-4 py-2 rounded-lg transition text-sm font-medium ${
                              attendance[student._id] === "present"
                                ? "bg-green-500 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-green-200"
                            }`}
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleAttendanceChange(student._id, "absent")
                            }
                            className={`px-4 py-2 rounded-lg transition text-sm font-medium ${
                              attendance[student._id] === "absent"
                                ? "bg-red-500 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-red-200"
                            }`}
                          >
                            Absent
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleAttendanceChange(student._id, "leave")
                            }
                            className={`px-4 py-2 rounded-lg transition text-sm font-medium ${
                              attendance[student._id] === "leave"
                                ? "bg-yellow-500 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-yellow-200"
                            }`}
                          >
                            Leave
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Total Students:{" "}
                <span className="font-semibold">{students.length}</span>
              </p>
              <p className="text-sm text-green-600">
                Present:{" "}
                <span className="font-semibold">
                  {Object.values(attendance).filter((s) => s === "present").length}
                </span>
              </p>
              <p className="text-sm text-red-600">
                Absent:{" "}
                <span className="font-semibold">
                  {Object.values(attendance).filter((s) => s === "absent").length}
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarkAttendance;
