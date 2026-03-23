import React, { useState, useEffect } from "react";
import CustomButton from "../../components/CustomButton";
import UpdatePasswordLoggedIn from "../../components/UpdatePasswordLoggedIn";
import axiosWrapper from "../../utils/AxiosWrapper";
import toast from "react-hot-toast";

const Profile = ({ profileData }) => {
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    gender: "",
    bloodGroup: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
  });

  useEffect(() => {
    if (profileData) {
      setFormData({
        phone: profileData.phone || "",
        gender: profileData.gender || "",
        bloodGroup: profileData.bloodGroup || "",
        dob: profileData.dob ? profileData.dob.split("T")[0] : "",
        address: profileData.address || "",
        city: profileData.city || "",
        state: profileData.state || "",
        pincode: profileData.pincode || "",
        country: profileData.country || "",
      });
    }
  }, [profileData]);

  if (!profileData) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSavePersonal = async () => {
    try {
      setIsLoading(true);
      toast.loading("Updating personal information...");
      const userToken = localStorage.getItem("userToken");
      
      const response = await axiosWrapper.patch(
        `/faculty/${profileData._id}`,
        {
          phone: formData.phone,
          gender: formData.gender,
          bloodGroup: formData.bloodGroup,
          dob: formData.dob,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      toast.dismiss();
      if (response.data.success) {
        toast.success("Personal information updated successfully!");
        setIsEditingPersonal(false);
        window.location.reload();
      } else {
        toast.error(response.data.message || "Failed to update information");
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Error updating information");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAddress = async () => {
    try {
      setIsLoading(true);
      toast.loading("Updating address information...");
      const userToken = localStorage.getItem("userToken");
      
      const response = await axiosWrapper.patch(
        `/faculty/${profileData._id}`,
        {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          country: formData.country,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      toast.dismiss();
      if (response.data.success) {
        toast.success("Address information updated successfully!");
        setIsEditingAddress(false);
        window.location.reload();
      } else {
        toast.error(response.data.message || "Failed to update information");
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Error updating information");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* Header Section */}
      <div className="flex items-center gap-8 mb-12 border-b pb-8 justify-between">
        <div className="flex items-center gap-8">
          <img
            src={`${process.env.REACT_APP_MEDIA_LINK}/${profileData.profile}`}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover ring-4 ring-blue-500 ring-offset-4"
          />
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {`${profileData.firstName} ${profileData.lastName}`}
            </h1>
            <p className="text-lg text-gray-600 mb-1">
              Employee ID: {profileData.employeeId}
            </p>
            <p className="text-lg text-blue-600 font-medium">
              {profileData.designation}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8 justify-end">
          <CustomButton
            onClick={() => setShowPasswordUpdate(!showPasswordUpdate)}
            variant="primary"
          >
            {showPasswordUpdate ? "Hide" : "Update Password"}
          </CustomButton>
        </div>
        {showPasswordUpdate && (
          <UpdatePasswordLoggedIn
            onClose={() => setShowPasswordUpdate(false)}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-12">
        {/* Personal Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              Personal Information
            </h2>
            {!isEditingPersonal && (
              <CustomButton
                variant="secondary"
                onClick={() => setIsEditingPersonal(true)}
              >
                Edit
              </CustomButton>
            )}
          </div>
          
          {!isEditingPersonal ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-500">Email</label>
                <p className="text-gray-900">{profileData.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Phone</label>
                <p className="text-gray-900">{profileData.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Gender
                </label>
                <p className="text-gray-900 capitalize">{profileData.gender}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Blood Group
                </label>
                <p className="text-gray-900">{profileData.bloodGroup}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Date of Birth
                </label>
                <p className="text-gray-900">{formatDate(profileData.dob)}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Joining Date
                </label>
                <p className="text-gray-900">
                  {formatDate(profileData.joiningDate)}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Salary
                </label>
                <p className="text-gray-900">
                  ₹{profileData.salary.toLocaleString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Status
                </label>
                <p className="text-gray-900 capitalize">{profileData.status}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Blood Group</label>
                  <select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <CustomButton
                  variant="secondary"
                  onClick={() => setIsEditingPersonal(false)}
                  disabled={isLoading}
                >
                  Cancel
                </CustomButton>
                <CustomButton
                  variant="primary"
                  onClick={handleSavePersonal}
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </CustomButton>
              </div>
            </div>
          )}
        </div>

        {/* Address Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              Address Information
            </h2>
            {!isEditingAddress && (
              <CustomButton
                variant="secondary"
                onClick={() => setIsEditingAddress(true)}
              >
                Edit
              </CustomButton>
            )}
          </div>
          
          {!isEditingAddress ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Address
                </label>
                <p className="text-gray-900">{profileData.address}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">City</label>
                <p className="text-gray-900">{profileData.city}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">State</label>
                <p className="text-gray-900">{profileData.state}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Pincode
                </label>
                <p className="text-gray-900">{profileData.pincode}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Country
                </label>
                <p className="text-gray-900">{profileData.country}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <CustomButton
                  variant="secondary"
                  onClick={() => setIsEditingAddress(false)}
                  disabled={isLoading}
                >
                  Cancel
                </CustomButton>
                <CustomButton
                  variant="primary"
                  onClick={handleSaveAddress}
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </CustomButton>
              </div>
            </div>
          )}
        </div>


      </div>
    </div>
  );
};

export default Profile;
