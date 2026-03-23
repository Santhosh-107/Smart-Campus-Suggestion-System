const materialModel = require("./models/material.model");
const subjectModel = require("./models/subject.model");
const branchModel = require("./models/branch.model");
const facultyDetailsModel = require("./models/details/faculty-details.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedAllBranchesMaterials = async () => {
  try {
    await connectToMongo();

    // Get all branches
    const branches = await branchModel.find();
    if (!branches || branches.length === 0) {
      console.error("Branches not found. Please seed branches first.");
      mongoose.connection.close();
      return;
    }

    // Material templates by semester and subject code pattern
    const materialTemplates = {
      // CSE Branch Materials
      "CSE102": [
        { title: "Physics Fundamentals - Mechanics and Thermodynamics", type: "notes" },
        { title: "Physics Lab Manual", type: "syllabus" },
        { title: "Physics Assignment 1 - Newton's Laws", type: "assignment" },
      ],
      "CSE104": [
        { title: "C Programming - Variables, Data Types, and Operators", type: "notes" },
        { title: "C Programming Functions and Recursion", type: "notes" },
        { title: "C Assignment - Array Manipulation", type: "assignment" },
      ],
      "CSE202": [
        { title: "OOP Concepts - Classes and Objects", type: "notes" },
        { title: "Inheritance and Polymorphism", type: "notes" },
        { title: "OOP Project Assignment", type: "assignment" },
      ],
      "CSE203": [
        { title: "Arrays and Linked Lists", type: "notes" },
        { title: "Stacks, Queues, and Trees", type: "notes" },
        { title: "DS Lab Assignment - Implementation", type: "assignment" },
      ],
      "CSE204": [
        { title: "SQL Fundamentals and Queries", type: "notes" },
        { title: "Database Design and Normalization", type: "notes" },
        { title: "DBMS Practical Assignment", type: "assignment" },
      ],
      "CSE302": [
        { title: "Process Management and CPU Scheduling", type: "notes" },
        { title: "Memory Management and Virtual Memory", type: "notes" },
        { title: "OS Case Study Project", type: "assignment" },
      ],
      "CSE303": [
        { title: "OSI Model and TCP/IP Protocol Stack", type: "notes" },
        { title: "Network Protocols and Communication", type: "notes" },
        { title: "Network Simulation Lab", type: "assignment" },
      ],
      "CSE502": [
        { title: "Supervised Learning Algorithms", type: "notes" },
        { title: "Decision Trees and Ensemble Methods", type: "notes" },
        { title: "ML Model Building Project", type: "assignment" },
      ],
      
      // AIDS Branch Materials
      "AIDS104": [
        { title: "Python Programming Basics", type: "notes" },
        { title: "Python Advanced Concepts", type: "notes" },
        { title: "Python Mini Project", type: "assignment" },
      ],
      "AIDS204": [
        { title: "Statistics Fundamentals - Descriptive Statistics", type: "notes" },
        { title: "Probability Theory and Distributions", type: "notes" },
        { title: "Statistical Analysis Assignment", type: "assignment" },
      ],
      "AIDS302": [
        { title: "Supervised Learning - Regression and Classification", type: "notes" },
        { title: "Model Evaluation and Validation", type: "notes" },
        { title: "ML Competition Participation", type: "assignment" },
      ],
      "AIDS402": [
        { title: "Deep Learning Fundamentals - Neural Networks", type: "notes" },
        { title: "Convolutional and Recurrent Networks", type: "notes" },
        { title: "Deep Learning Project", type: "assignment" },
      ],
      "AIDS502": [
        { title: "Computer Vision - Image Processing", type: "notes" },
        { title: "Object Detection and Segmentation", type: "notes" },
        { title: "Vision Application Project", type: "assignment" },
      ],
      "AIDS603": [
        { title: "Building Recommendation Engines", type: "notes" },
        { title: "Collaborative and Content-based Filtering", type: "notes" },
        { title: "Recommendation System Implementation", type: "assignment" },
      ],
      
      // AIML Branch Materials
      "AIML104": [
        { title: "Python for Machine Learning", type: "notes" },
        { title: "Data Handling with NumPy and Pandas", type: "notes" },
        { title: "Python ML Tools Setup", type: "assignment" },
      ],
      "AIML302": [
        { title: "Supervised Learning Algorithms Deep Dive", type: "notes" },
        { title: "Feature Engineering Techniques", type: "notes" },
        { title: "Algorithm Implementation Lab", type: "assignment" },
      ],
      "AIML402": [
        { title: "RNNs for Sequential Data", type: "notes" },
        { title: "LSTM and GRU Networks", type: "notes" },
        { title: "Sequence Prediction Project", type: "assignment" },
      ],
      "AIML503": [
        { title: "Reinforcement Learning Fundamentals", type: "notes" },
        { title: "Q-Learning and Policy Gradients", type: "notes" },
        { title: "Game Playing Agent Project", type: "assignment" },
      ],
      "AIML601": [
        { title: "Attention Mechanisms in Deep Learning", type: "notes" },
        { title: "Transformer Architecture and BERT", type: "notes" },
        { title: "Transformer Model Implementation", type: "assignment" },
      ],
      
      // DS Branch Materials
      "DS104": [
        { title: "Python for Data Analysis", type: "notes" },
        { title: "Data Science Libraries Overview", type: "notes" },
        { title: "Python Data Science Setup", type: "assignment" },
      ],
      "DS203": [
        { title: "Descriptive and Inferential Statistics", type: "notes" },
        { title: "Hypothesis Testing and Confidence Intervals", type: "notes" },
        { title: "Statistical Analysis Casework", type: "assignment" },
      ],
      "DS303": [
        { title: "Data Visualization with Matplotlib and Seaborn", type: "notes" },
        { title: "Dashboard Creation and Storytelling", type: "notes" },
        { title: "Visualization Project", type: "assignment" },
      ],
      "DS402": [
        { title: "Predictive Models - Regression and Classification", type: "notes" },
        { title: "Model Validation and Cross-validation", type: "notes" },
        { title: "Predictive Modeling Project", type: "assignment" },
      ],
      "DS503": [
        { title: "Recommendation System Basics", type: "notes" },
        { title: "Collaborative Filtering Techniques", type: "notes" },
        { title: "Recommendation Engine Implementation", type: "assignment" },
      ],
    };

    // Clear existing materials
    await materialModel.deleteMany({});

    let totalMaterials = 0;

    for (const branch of branches) {
      const facultyList = await facultyDetailsModel.find({ branchId: branch._id });
      
      if (facultyList.length === 0) {
        console.log(`⚠ No faculty found for ${branch.name}, skipping materials...`);
        continue;
      }

      const faculty = facultyList[0]; // Use first faculty member
      const subjects = await subjectModel.find({ branch: branch._id });

      for (const subject of subjects) {
        // Check if there are templates for this subject code
        const templates = materialTemplates[subject.code];
        
        if (!templates) {
          // Create generic materials for subjects without specific templates
          const genericMaterials = [
            { title: `${subject.name} - Complete Notes`, type: "notes" },
            { title: `${subject.name} - Assignment`, type: "assignment" },
            { title: `${subject.name} - Syllabus and Course Outline`, type: "syllabus" },
          ];

          for (const material of genericMaterials) {
            await materialModel.create({
              title: material.title,
              subject: subject._id,
              faculty: faculty._id,
              file: `${subject.code}_${material.type}.pdf`,
              semester: subject.semester,
              branch: branch._id,
              type: material.type,
            });
            totalMaterials++;
          }
        } else {
          // Use predefined templates
          for (const template of templates) {
            await materialModel.create({
              title: template.title,
              subject: subject._id,
              faculty: faculty._id,
              file: `${subject.code}_${template.type}.pdf`,
              semester: subject.semester,
              branch: branch._id,
              type: template.type,
            });
            totalMaterials++;
          }
        }
      }

      console.log(`✓ ${branch.name}: Materials added for ${subjects.length} subjects`);
    }

    console.log(`\n✓ Total materials added: ${totalMaterials}`);
    
    // Display summary by branch and semester
    console.log("\n=== Materials Summary by Branch ===\n");
    
    for (const branch of branches) {
      const materials = await materialModel.find({ branch: branch._id });
      if (materials.length > 0) {
        console.log(`${branch.name} (${branch.branchId}):`);
        
        // Group by semester
        const bySemester = {};
        for (let i = 1; i <= 8; i++) {
          const semMaterials = materials.filter(m => m.semester === i);
          if (semMaterials.length > 0) {
            bySemester[i] = semMaterials.length;
          }
        }
        
        for (const [sem, count] of Object.entries(bySemester)) {
          console.log(`  Semester ${sem}: ${count} materials`);
        }
        console.log("");
      }
    }

    console.log("✓ Material seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding materials:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedAllBranchesMaterials();
