const branchModel = require("./models/branch.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedBranches = async () => {
  try {
    await connectToMongo();

    // Clear existing branches
    await branchModel.deleteMany({});

    const branches = [
      { branchId: "IT", name: "Information Technology" },
      { branchId: "CSE", name: "Computer Science and Engineering" },
      { branchId: "AI_DS", name: "AI&DS" },
      { branchId: "AI_ML", name: "AI&ML" },
      { branchId: "DS", name: "Data Science" },
      { branchId: "EEE", name: "Electrical and Electronics Engineering" },
      { branchId: "ECE", name: "Electronics and Communication Engineering" },
      { branchId: "MECH", name: "Mechanical Engineering" },
      { branchId: "CIVIL", name: "Civil Engineering" },
      { branchId: "CHEM", name: "Chemical Engineering" },
      { branchId: "BIOTECH", name: "Biotechnology" },
      { branchId: "AERO", name: "Aerospace Engineering" },
      { branchId: "AUTO", name: "Automobile Engineering" },
      { branchId: "BIOMED", name: "Biomedical Engineering" },
      { branchId: "ENV", name: "Environmental Engineering" },
      { branchId: "INDUSTRIAL", name: "Industrial Engineering" },
      { branchId: "MARINE", name: "Marine Engineering" },
      { branchId: "MINING", name: "Mining Engineering" },
      { branchId: "PETRO", name: "Petroleum Engineering" },
      { branchId: "PRODUCTION", name: "Production Engineering" },
      { branchId: "TEXTILE", name: "Textile Engineering" },
    ];

    await branchModel.insertMany(branches);

    console.log("Branches seeded successfully!");
    console.log("Branches added:", branches.map(b => b.name).join(", "));
  } catch (error) {
    console.error("Error seeding branches:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedBranches();