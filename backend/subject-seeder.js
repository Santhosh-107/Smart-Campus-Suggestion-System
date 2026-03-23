const subjectModel = require("./models/subject.model");
const branchModel = require("./models/branch.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedSubjects = async () => {
  try {
    await connectToMongo();

    // Get IT branch ID
    const itBranch = await branchModel.findOne({ branchId: "IT" });
    
    if (!itBranch) {
      console.error("IT branch not found. Please seed branches first.");
      mongoose.connection.close();
      return;
    }

    // Clear existing subjects for IT branch
    await subjectModel.deleteMany({ branch: itBranch._id });

    const itSubjects = [
      // Semester 1
      { name: "Engineering Mathematics I", code: "IT101", branch: itBranch._id, semester: 1, credits: 4 },
      { name: "Physics", code: "IT102", branch: itBranch._id, semester: 1, credits: 4 },
      { name: "Chemistry", code: "IT103", branch: itBranch._id, semester: 1, credits: 4 },
      { name: "Programming in C", code: "IT104", branch: itBranch._id, semester: 1, credits: 4 },
      { name: "Digital Logic Design", code: "IT105", branch: itBranch._id, semester: 1, credits: 3 },

      // Semester 2
      { name: "Engineering Mathematics II", code: "IT201", branch: itBranch._id, semester: 2, credits: 4 },
      { name: "Object Oriented Programming with Java", code: "IT202", branch: itBranch._id, semester: 2, credits: 4 },
      { name: "Data Structures", code: "IT203", branch: itBranch._id, semester: 2, credits: 4 },
      { name: "Database Management Systems", code: "IT204", branch: itBranch._id, semester: 2, credits: 4 },
      { name: "Web Development Fundamentals", code: "IT205", branch: itBranch._id, semester: 2, credits: 3 },

      // Semester 3
      { name: "Design and Analysis of Algorithms", code: "IT301", branch: itBranch._id, semester: 3, credits: 4 },
      { name: "Operating Systems", code: "IT302", branch: itBranch._id, semester: 3, credits: 4 },
      { name: "Computer Networks", code: "IT303", branch: itBranch._id, semester: 3, credits: 4 },
      { name: "Python Programming", code: "IT304", branch: itBranch._id, semester: 3, credits: 4 },
      { name: "Software Engineering", code: "IT305", branch: itBranch._id, semester: 3, credits: 3 },

      // Semester 4
      { name: "Compiler Design", code: "IT401", branch: itBranch._id, semester: 4, credits: 4 },
      { name: "Database Systems Advanced Concepts", code: "IT402", branch: itBranch._id, semester: 4, credits: 4 },
      { name: "Web Technologies (HTML, CSS, JavaScript)", code: "IT403", branch: itBranch._id, semester: 4, credits: 4 },
      { name: "Discrete Mathematics", code: "IT404", branch: itBranch._id, semester: 4, credits: 4 },
      { name: "Mobile Application Development", code: "IT405", branch: itBranch._id, semester: 4, credits: 3 },

      // Semester 5
      { name: "Artificial Intelligence", code: "IT501", branch: itBranch._id, semester: 5, credits: 4 },
      { name: "Machine Learning", code: "IT502", branch: itBranch._id, semester: 5, credits: 4 },
      { name: "Cloud Computing", code: "IT503", branch: itBranch._id, semester: 5, credits: 4 },
      { name: "Cybersecurity", code: "IT504", branch: itBranch._id, semester: 5, credits: 4 },
      { name: "Advanced Web Development (MERN Stack)", code: "IT505", branch: itBranch._id, semester: 5, credits: 3 },

      // Semester 6
      { name: "System Design and Architecture", code: "IT601", branch: itBranch._id, semester: 6, credits: 4 },
      { name: "DevOps and CI/CD", code: "IT602", branch: itBranch._id, semester: 6, credits: 4 },
      { name: "Data Science and Analytics", code: "IT603", branch: itBranch._id, semester: 6, credits: 4 },
      { name: "Internet of Things (IoT)", code: "IT604", branch: itBranch._id, semester: 6, credits: 4 },
      { name: "Information Security", code: "IT605", branch: itBranch._id, semester: 6, credits: 3 },

      // Semester 7
      { name: "Big Data Analytics", code: "IT701", branch: itBranch._id, semester: 7, credits: 4 },
      { name: "Blockchain Technology", code: "IT702", branch: itBranch._id, semester: 7, credits: 4 },
      { name: "Microservices Architecture", code: "IT703", branch: itBranch._id, semester: 7, credits: 4 },
      { name: "Advanced Machine Learning", code: "IT704", branch: itBranch._id, semester: 7, credits: 4 },
      { name: "Deep Learning", code: "IT705", branch: itBranch._id, semester: 7, credits: 3 },

      // Semester 8
      { name: "Project Management", code: "IT801", branch: itBranch._id, semester: 8, credits: 4 },
      { name: "Enterprise Application Integration", code: "IT802", branch: itBranch._id, semester: 8, credits: 4 },
      { name: "Natural Language Processing", code: "IT803", branch: itBranch._id, semester: 8, credits: 4 },
      { name: "Computer Vision", code: "IT804", branch: itBranch._id, semester: 8, credits: 4 },
      { name: "Capstone Project", code: "IT805", branch: itBranch._id, semester: 8, credits: 6 },
    ];

    await subjectModel.insertMany(itSubjects);

    console.log("IT Subjects seeded successfully!");
    console.log("Total subjects added:", itSubjects.length);
    console.log("\nSubjects by Semester:");
    for (let sem = 1; sem <= 8; sem++) {
      const semSubjects = itSubjects.filter(s => s.semester === sem);
      console.log(`Semester ${sem}: ${semSubjects.map(s => s.code).join(", ")}`);
    }
  } catch (error) {
    console.error("Error seeding subjects:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedSubjects();
