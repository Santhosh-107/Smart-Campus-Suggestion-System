const facultyDetailsModel = require("./models/details/faculty-details.model");
const branchModel = require("./models/branch.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedAllBranchesFaculty = async () => {
  try {
    await connectToMongo();

    const branches = await branchModel.find();
    if (!branches || branches.length === 0) {
      console.error("Branches not found. Please seed branches first.");
      mongoose.connection.close();
      return;
    }

    const branchFaculty = {
      "CSE": [
        {
          employeeId: 20101,
          firstName: "Dr. Ravi",
          lastName: "Shankar",
          email: "ravi.shankar@college.edu",
          phone: "9876543220",
          address: "100 Tech Road",
          city: "Tech City",
          state: "State",
          pincode: "560002",
          country: "India",
          gender: "male",
          dob: new Date("1982-06-12"),
          designation: "Associate Professor",
          joiningDate: new Date("2014-07-01"),
          salary: 52000,
          status: "active",
          bloodGroup: "A+",
          password: "faculty123",
        },
        {
          employeeId: 20102,
          firstName: "Neha",
          lastName: "Verma",
          email: "neha.verma@college.edu",
          phone: "9876543221",
          address: "101 Tech Road",
          city: "Tech City",
          state: "State",
          pincode: "560002",
          country: "India",
          gender: "female",
          dob: new Date("1989-04-18"),
          designation: "Assistant Professor",
          joiningDate: new Date("2017-08-01"),
          salary: 46000,
          status: "active",
          bloodGroup: "B+",
          password: "faculty123",
        },
      ],
      "AI_DS": [
        {
          employeeId: 30101,
          firstName: "Dr. Anand",
          lastName: "Sharma",
          email: "anand.sharma@college.edu",
          phone: "9876543230",
          address: "200 AI Lane",
          city: "Tech City",
          state: "State",
          pincode: "560003",
          country: "India",
          gender: "male",
          dob: new Date("1983-09-22"),
          designation: "Associate Professor",
          joiningDate: new Date("2013-06-01"),
          salary: 54000,
          status: "active",
          bloodGroup: "O+",
          password: "faculty123",
        },
        {
          employeeId: 30102,
          firstName: "Swati",
          lastName: "Gupta",
          email: "swati.gupta@college.edu",
          phone: "9876543231",
          address: "201 AI Lane",
          city: "Tech City",
          state: "State",
          pincode: "560003",
          country: "India",
          gender: "female",
          dob: new Date("1990-02-14"),
          designation: "Assistant Professor",
          joiningDate: new Date("2018-09-01"),
          salary: 48000,
          status: "active",
          bloodGroup: "AB+",
          password: "faculty123",
        },
      ],
      "AI_ML": [
        {
          employeeId: 40101,
          firstName: "Prof. Vikram",
          lastName: "Singh",
          email: "vikram.singh@college.edu",
          phone: "9876543240",
          address: "300 ML Avenue",
          city: "Tech City",
          state: "State",
          pincode: "560004",
          country: "India",
          gender: "male",
          dob: new Date("1980-11-08"),
          designation: "Professor",
          joiningDate: new Date("2010-01-01"),
          salary: 60000,
          status: "active",
          bloodGroup: "B-",
          password: "faculty123",
        },
        {
          employeeId: 40102,
          firstName: "Divya",
          lastName: "Mishra",
          email: "divya.mishra@college.edu",
          phone: "9876543241",
          address: "301 ML Avenue",
          city: "Tech City",
          state: "State",
          pincode: "560004",
          country: "India",
          gender: "female",
          dob: new Date("1991-05-25"),
          designation: "Assistant Professor",
          joiningDate: new Date("2019-08-01"),
          salary: 47000,
          status: "active",
          bloodGroup: "A-",
          password: "faculty123",
        },
      ],
      "DS": [
        {
          employeeId: 50101,
          firstName: "Dr. Suresh",
          lastName: "Patel",
          email: "suresh.patel@college.edu",
          phone: "9876543250",
          address: "400 Data Street",
          city: "Tech City",
          state: "State",
          pincode: "560005",
          country: "India",
          gender: "male",
          dob: new Date("1984-03-19"),
          designation: "Associate Professor",
          joiningDate: new Date("2015-07-01"),
          salary: 53000,
          status: "active",
          bloodGroup: "O-",
          password: "faculty123",
        },
        {
          employeeId: 50102,
          firstName: "Meera",
          lastName: "Iyer",
          email: "meera.iyer@college.edu",
          phone: "9876543251",
          address: "401 Data Street",
          city: "Tech City",
          state: "State",
          pincode: "560005",
          country: "India",
          gender: "female",
          dob: new Date("1992-07-30"),
          designation: "Assistant Professor",
          joiningDate: new Date("2020-08-01"),
          salary: 45000,
          status: "active",
          bloodGroup: "AB-",
          password: "faculty123",
        },
      ],
    };

    let totalAdded = 0;

    for (const [branchId, facultyList] of Object.entries(branchFaculty)) {
      const branch = branches.find(b => b.branchId === branchId);
      if (!branch) {
        console.log(`Branch ${branchId} not found, skipping...`);
        continue;
      }

      // Check if faculty already exists for this branch
      const existingCount = await facultyDetailsModel.countDocuments({ branchId: branch._id });
      if (existingCount > 0) {
        console.log(`✓ ${branchId}: Faculty already exists (${existingCount} members)`);
        continue;
      }

      const facultyWithBranch = facultyList.map(faculty => ({
        ...faculty,
        branchId: branch._id,
      }));

      await facultyDetailsModel.insertMany(facultyWithBranch);
      console.log(`✓ ${branchId}: ${facultyList.length} faculty members added`);
      
      totalAdded += facultyList.length;
    }

    console.log(`\n✓ Total faculty members added: ${totalAdded}`);
    console.log("\nFaculty seeding completed successfully!");

    // Display summary
    console.log("\n=== Faculty Summary ===\n");
    for (const [branchId, facultyList] of Object.entries(branchFaculty)) {
      const branch = branches.find(b => b.branchId === branchId);
      console.log(`${branch.name} (${branchId}):`);
      facultyList.forEach(f => {
        console.log(`  - ${f.firstName} ${f.lastName} (${f.designation})`);
      });
    }

  } catch (error) {
    console.error("Error seeding faculty:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedAllBranchesFaculty();
