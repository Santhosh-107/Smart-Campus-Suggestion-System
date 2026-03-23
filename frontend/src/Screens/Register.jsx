import React, { useState, useEffect } from "react";
import { FiUserPlus } from "react-icons/fi";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import CustomButton from "../components/CustomButton";
import axiosWrapper from "../utils/AxiosWrapper";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    semester: "",
    branchId: "",
    gender: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    bloodGroup: "",
  });

  const [branches, setBranches] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [branchesLoading, setBranchesLoading] = useState(true);

  useEffect(() => {
    getBranches();
  }, []);

  const getBranches = async () => {
    try {
      console.log("Fetching branches from API...");
      const response = await axiosWrapper.get("/branch");
      console.log("API Response:", response);
      console.log("Response data:", response.data);
      if (response.data.success) {
        console.log("Setting branches:", response.data.data.length, "branches");
        setBranches(response.data.data);
      } else {
        console.log("API returned success: false");
        toast.error("Failed to load branches");
      }
    } catch (error) {
      console.error("Error fetching branches:", error);
      console.error("Error response:", error.response);
      toast.error("Error loading branches");
    } finally {
      setBranchesLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.firstName || !formData.lastName || !formData.email || 
        !formData.password || !formData.phone || !formData.semester || 
        !formData.branchId || !formData.gender || !formData.dob ||
        !formData.address || !formData.city || !formData.state || 
        !formData.pincode || !formData.country) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (file) {
      data.append("file", file);
    }

    try {
      const response = await axiosWrapper.post("/student/register", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.success) {
        toast.success("Registration successful! Please login.");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Registration error", error);
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Toaster />
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Student Registration</h1>
          <p className="text-gray-600">Create your account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">First Name *</label>
              <input
                type="text"
                name="firstName"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.firstName}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Last Name *</label>
              <input
                type="text"
                name="lastName"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.lastName}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Password *</label>
              <input
                type="password"
                name="password"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Phone *</label>
              <input
                type="text"
                name="phone"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Semester *</label>
              <input
                type="number"
                name="semester"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.semester}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Branch *</label>
              <select
                name="branchId"
                required
                disabled={branchesLoading || branches.length === 0}
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                value={formData.branchId}
                onChange={handleInputChange}
              >
                <option value="">
                  {branchesLoading ? "Loading branches..." : branches.length === 0 ? "No branches available" : "Select Branch"}
                </option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </select>
              {!formData.branchId && !branchesLoading && (
                <p className="text-red-500 text-xs mt-1">Please select a branch to continue</p>
              )}
              {branches.length === 0 && !branchesLoading && (
                <p className="text-red-500 text-xs mt-1">No branches available. Please contact administration.</p>
              )}
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Gender *</label>
              <select
                name="gender"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.gender}
                onChange={handleInputChange}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-800 text-sm font-medium mb-2">Date of Birth *</label>
            <input
              type="date"
              name="dob"
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.dob}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label className="block text-gray-800 text-sm font-medium mb-2">Address *</label>
            <input
              type="text"
              name="address"
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.address}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">City *</label>
              <input
                type="text"
                name="city"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.city}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">State *</label>
              <input
                type="text"
                name="state"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.state}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Pincode *</label>
              <input
                type="text"
                name="pincode"
                required
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.pincode}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-800 text-sm font-medium mb-2">Country *</label>
            <input
              type="text"
              name="country"
              required
              className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.country}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Blood Group</label>
              <select
                name="bloodGroup"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.bloodGroup}
                onChange={handleInputChange}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-800 text-sm font-medium mb-2">Profile Picture</label>
              <input
                type="file"
                accept="image/*"
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <CustomButton
            type="submit"
            disabled={loading || !formData.branchId || branchesLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2.5 px-4 rounded-lg transition duration-200 flex justify-center items-center gap-2"
          >
            {loading ? "Registering..." : branchesLoading ? "Loading branches..." : !formData.branchId ? "Please select a branch" : "Register"}
            <FiUserPlus className="text-lg" />
          </CustomButton>
        </form>

        <div className="text-center mt-6">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link to="/" className="text-blue-600 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;