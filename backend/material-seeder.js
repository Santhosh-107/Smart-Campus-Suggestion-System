const materialModel = require("./models/material.model");
const subjectModel = require("./models/subject.model");
const branchModel = require("./models/branch.model");
const facultyDetailsModel = require("./models/details/faculty-details.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedMaterials = async () => {
  try {
    await connectToMongo();

    // Get IT branch
    const itBranch = await branchModel.findOne({ branchId: "IT" });
    if (!itBranch) {
      console.error("IT branch not found. Please seed branches first.");
      mongoose.connection.close();
      return;
    }

    // Get first faculty member (or create one if needed)
    let faculty = await facultyDetailsModel.findOne({ branchId: itBranch._id });
    if (!faculty) {
      console.error("No faculty found for IT branch. Please create a faculty user first.");
      mongoose.connection.close();
      return;
    }

    // Clear existing materials for IT branch
    await materialModel.deleteMany({ branch: itBranch._id });

    // Get some IT subjects
    const programmingInC = await subjectModel.findOne({ code: "IT104" });
    const dataStructures = await subjectModel.findOne({ code: "IT203" });
    const databases = await subjectModel.findOne({ code: "IT204" });
    const webDev = await subjectModel.findOne({ code: "IT205" });
    const algorithms = await subjectModel.findOne({ code: "IT301" });
    const os = await subjectModel.findOne({ code: "IT302" });
    const networks = await subjectModel.findOne({ code: "IT303" });
    const python = await subjectModel.findOne({ code: "IT304" });
    const ai = await subjectModel.findOne({ code: "IT501" });
    const ml = await subjectModel.findOne({ code: "IT502" });

    const materials = [
      // Programming in C Materials
      {
        title: "C Programming Basics - Variables and Data Types",
        subject: programmingInC._id,
        faculty: faculty._id,
        file: "C_Programming_Basics.pdf",
        semester: 1,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "C Programming Assignment 1 - Array Operations",
        subject: programmingInC._id,
        faculty: faculty._id,
        file: "C_Assignment_1.pdf",
        semester: 1,
        branch: itBranch._id,
        type: "assignment",
      },
      {
        title: "Data Structures Using C - Syllabus",
        subject: programmingInC._id,
        faculty: faculty._id,
        file: "C_Programming_Syllabus.pdf",
        semester: 1,
        branch: itBranch._id,
        type: "syllabus",
      },

      // Data Structures Materials
      {
        title: "Arrays and Linked Lists",
        subject: dataStructures._id,
        faculty: faculty._id,
        file: "Data_Structures_Arrays_LinkedLists.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Stacks and Queues Implementation",
        subject: dataStructures._id,
        faculty: faculty._id,
        file: "Data_Structures_Stacks_Queues.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Trees and Graphs Concepts",
        subject: dataStructures._id,
        faculty: faculty._id,
        file: "Data_Structures_Trees_Graphs.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Data Structures Assignment - Implement BST",
        subject: dataStructures._id,
        faculty: faculty._id,
        file: "DS_Assignment.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "assignment",
      },

      // Database Materials
      {
        title: "SQL Fundamentals and Queries",
        subject: databases._id,
        faculty: faculty._id,
        file: "SQL_Fundamentals.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Database Design and Normalization",
        subject: databases._id,
        faculty: faculty._id,
        file: "Database_Design_Normalization.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "DBMS Lab Assignment - Create and Query Database",
        subject: databases._id,
        faculty: faculty._id,
        file: "DBMS_Lab_Assignment.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "assignment",
      },

      // Web Development Materials
      {
        title: "HTML and CSS Fundamentals",
        subject: webDev._id,
        faculty: faculty._id,
        file: "Web_Dev_HTML_CSS.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "JavaScript Basics and DOM Manipulation",
        subject: webDev._id,
        faculty: faculty._id,
        file: "Web_Dev_JavaScript.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Web Development Project Assignment",
        subject: webDev._id,
        faculty: faculty._id,
        file: "Web_Dev_Project.pdf",
        semester: 2,
        branch: itBranch._id,
        type: "assignment",
      },

      // Algorithms Materials
      {
        title: "Algorithm Complexity Analysis",
        subject: algorithms._id,
        faculty: faculty._id,
        file: "Algorithms_Complexity.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Sorting and Searching Algorithms",
        subject: algorithms._id,
        faculty: faculty._id,
        file: "Algorithms_Sorting_Searching.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Dynamic Programming Problems",
        subject: algorithms._id,
        faculty: faculty._id,
        file: "Algorithms_DP.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },

      // Operating Systems Materials
      {
        title: "Process Management and Scheduling",
        subject: os._id,
        faculty: faculty._id,
        file: "OS_Process_Management.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Memory Management and Virtual Memory",
        subject: os._id,
        faculty: faculty._id,
        file: "OS_Memory_Management.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },

      // Computer Networks Materials
      {
        title: "OSI Model and TCP/IP Stack",
        subject: networks._id,
        faculty: faculty._id,
        file: "Networks_OSI_TCPIP.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Network Protocols and Communication",
        subject: networks._id,
        faculty: faculty._id,
        file: "Networks_Protocols.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },

      // Python Materials
      {
        title: "Python Basics - Variables, Functions, and Control Flow",
        subject: python._id,
        faculty: faculty._id,
        file: "Python_Basics.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Object Oriented Programming in Python",
        subject: python._id,
        faculty: faculty._id,
        file: "Python_OOP.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Python Assignment - Build a Project",
        subject: python._id,
        faculty: faculty._id,
        file: "Python_Project.pdf",
        semester: 3,
        branch: itBranch._id,
        type: "assignment",
      },

      // AI Materials
      {
        title: "Introduction to Artificial Intelligence",
        subject: ai._id,
        faculty: faculty._id,
        file: "AI_Introduction.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Search Algorithms and Game Playing",
        subject: ai._id,
        faculty: faculty._id,
        file: "AI_Search_Algorithms.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Knowledge Representation and Reasoning",
        subject: ai._id,
        faculty: faculty._id,
        file: "AI_Knowledge_Systems.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "notes",
      },

      // Machine Learning Materials
      {
        title: "Machine Learning Fundamentals",
        subject: ml._id,
        faculty: faculty._id,
        file: "ML_Fundamentals.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Supervised Learning - Regression and Classification",
        subject: ml._id,
        faculty: faculty._id,
        file: "ML_Supervised_Learning.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "Unsupervised Learning - Clustering and Dimensionality Reduction",
        subject: ml._id,
        faculty: faculty._id,
        file: "ML_Unsupervised.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "notes",
      },
      {
        title: "ML Project Assignment - Build a Model",
        subject: ml._id,
        faculty: faculty._id,
        file: "ML_Project.pdf",
        semester: 5,
        branch: itBranch._id,
        type: "assignment",
      },
    ];

    await materialModel.insertMany(materials);

    console.log("IT Materials seeded successfully!");
    console.log("Total materials added:", materials.length);
    
    // Group by subject and count
    const bySubject = {};
    materials.forEach(m => {
      const subjectCode = [
        { id: programmingInC._id, code: "IT104" },
        { id: dataStructures._id, code: "IT203" },
        { id: databases._id, code: "IT204" },
        { id: webDev._id, code: "IT205" },
        { id: algorithms._id, code: "IT301" },
        { id: os._id, code: "IT302" },
        { id: networks._id, code: "IT303" },
        { id: python._id, code: "IT304" },
        { id: ai._id, code: "IT501" },
        { id: ml._id, code: "IT502" },
      ].find(s => s.id.toString() === m.subject.toString())?.code;
      
      bySubject[subjectCode] = (bySubject[subjectCode] || 0) + 1;
    });

    console.log("\nMaterials by Subject:");
    Object.entries(bySubject).forEach(([subject, count]) => {
      console.log(`${subject}: ${count} materials`);
    });
  } catch (error) {
    console.error("Error seeding materials:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedMaterials();
