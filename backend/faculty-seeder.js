const facultyDetailsModel = require("./models/details/faculty-details.model");
const branchModel = require("./models/branch.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedFaculty = async () => {
  try {
    await connectToMongo();

    // Get IT branch
    const itBranch = await branchModel.findOne({ branchId: "IT" });
    if (!itBranch) {
      console.error("IT branch not found. Please seed branches first.");
      mongoose.connection.close();
      return;
    }

    // Clear existing IT faculty (optional - comment out to keep existing)
    // await facultyDetailsModel.deleteMany({ branchId: itBranch._id });

    // Check if faculty already exists
    const existingFaculty = await facultyDetailsModel.findOne({ branchId: itBranch._id });
    if (existingFaculty) {
      console.log("Faculty already exists for IT branch:");
      console.log(`- ${existingFaculty.firstName} ${existingFaculty.lastName} (${existingFaculty.email})`);
      mongoose.connection.close();
      return;
    }

    const facultyMembers = [
      {
        employeeId: 10101,
        firstName: "Rajesh",
        lastName: "Kumar",
        email: "rajesh.kumar@college.edu",
        phone: "9876543210",
        address: "123 Faculty Lane",
        city: "Tech City",
        state: "IT State",
        pincode: "560001",
        country: "India",
        gender: "male",
        dob: new Date("1985-05-15"),
        designation: "Assistant Professor",
        joiningDate: new Date("2015-08-01"),
        salary: 45000,
        status: "active",
        bloodGroup: "B+",
        branchId: itBranch._id,
        password: "faculty123",
      },
      {
        employeeId: 10102,
        firstName: "Priya",
        lastName: "Singh",
        email: "priya.singh@college.edu",
        phone: "9876543211",
        address: "456 Faculty Lane",
        city: "Tech City",
        state: "IT State",
        pincode: "560001",
        country: "India",
        gender: "female",
        dob: new Date("1988-03-20"),
        designation: "Associate Professor",
        joiningDate: new Date("2018-06-01"),
        salary: 55000,
        status: "active",
        bloodGroup: "O+",
        branchId: itBranch._id,
        password: "faculty123",
      },
      {
        employeeId: 10103,
        firstName: "Amit",
        lastName: "Patel",
        email: "amit.patel@college.edu",
        phone: "9876543212",
        address: "789 Faculty Lane",
        city: "Tech City",
        state: "IT State",
        pincode: "560001",
        country: "India",
        gender: "male",
        dob: new Date("1987-07-10"),
        designation: "Assistant Professor",
        joiningDate: new Date("2016-09-01"),
        salary: 48000,
        status: "active",
        bloodGroup: "A+",
        branchId: itBranch._id,
        password: "faculty123",
      },
    ];

    await facultyDetailsModel.insertMany(facultyMembers);

    console.log("IT Faculty seeded successfully!");
    console.log("Total faculty members added:", facultyMembers.length);
    console.log("\nFaculty Members:");
    facultyMembers.forEach(f => {
      console.log(`- ${f.firstName} ${f.lastName} (${f.email}) - ${f.designation}`);
    });
  } catch (error) {
    console.error("Error seeding faculty:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedFaculty();
