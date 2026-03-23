const subjectModel = require("./models/subject.model");
const branchModel = require("./models/branch.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedAllBranchesSubjects = async () => {
  try {
    await connectToMongo();

    // Get all branches
    const branches = await branchModel.find();
    
    if (!branches || branches.length === 0) {
      console.error("No branches found. Please seed branches first.");
      mongoose.connection.close();
      return;
    }

    // Define subjects for each branch
    const branchSubjects = {
      "CSE": [
        // Semester 1
        { name: "Engineering Mathematics I", code: "CSE101", semester: 1, credits: 4 },
        { name: "Physics", code: "CSE102", semester: 1, credits: 4 },
        { name: "Chemistry", code: "CSE103", semester: 1, credits: 4 },
        { name: "Programming in C", code: "CSE104", semester: 1, credits: 4 },
        { name: "Digital Logic Design", code: "CSE105", semester: 1, credits: 3 },
        
        // Semester 2
        { name: "Engineering Mathematics II", code: "CSE201", semester: 2, credits: 4 },
        { name: "Object Oriented Programming", code: "CSE202", semester: 2, credits: 4 },
        { name: "Data Structures", code: "CSE203", semester: 2, credits: 4 },
        { name: "Database Management Systems", code: "CSE204", semester: 2, credits: 4 },
        { name: "Web Development Basics", code: "CSE205", semester: 2, credits: 3 },
        
        // Semester 3
        { name: "Design and Analysis of Algorithms", code: "CSE301", semester: 3, credits: 4 },
        { name: "Operating Systems", code: "CSE302", semester: 3, credits: 4 },
        { name: "Computer Networks", code: "CSE303", semester: 3, credits: 4 },
        { name: "Discrete Mathematics", code: "CSE304", semester: 3, credits: 4 },
        { name: "Software Engineering", code: "CSE305", semester: 3, credits: 3 },
        
        // Semester 4 - 8
        { name: "Compiler Design", code: "CSE401", semester: 4, credits: 4 },
        { name: "Advanced Database Concepts", code: "CSE402", semester: 4, credits: 4 },
        { name: "Web Technologies", code: "CSE403", semester: 4, credits: 4 },
        { name: "Microprocessors", code: "CSE404", semester: 4, credits: 4 },
        { name: "Mobile Application Development", code: "CSE405", semester: 4, credits: 3 },
        
        { name: "Artificial Intelligence", code: "CSE501", semester: 5, credits: 4 },
        { name: "Machine Learning", code: "CSE502", semester: 5, credits: 4 },
        { name: "Cloud Computing", code: "CSE503", semester: 5, credits: 4 },
        { name: "Cybersecurity", code: "CSE504", semester: 5, credits: 4 },
        { name: "Advanced Web Development", code: "CSE505", semester: 5, credits: 3 },
        
        { name: "System Design and Architecture", code: "CSE601", semester: 6, credits: 4 },
        { name: "DevOps and CI/CD", code: "CSE602", semester: 6, credits: 4 },
        { name: "Data Science", code: "CSE603", semester: 6, credits: 4 },
        { name: "IoT", code: "CSE604", semester: 6, credits: 4 },
        { name: "Information Security", code: "CSE605", semester: 6, credits: 3 },
        
        { name: "Big Data Analytics", code: "CSE701", semester: 7, credits: 4 },
        { name: "Blockchain Technology", code: "CSE702", semester: 7, credits: 4 },
        { name: "Microservices Architecture", code: "CSE703", semester: 7, credits: 4 },
        { name: "Advanced Machine Learning", code: "CSE704", semester: 7, credits: 4 },
        { name: "Deep Learning", code: "CSE705", semester: 7, credits: 3 },
        
        { name: "Project Management", code: "CSE801", semester: 8, credits: 4 },
        { name: "Enterprise Application Integration", code: "CSE802", semester: 8, credits: 4 },
        { name: "Natural Language Processing", code: "CSE803", semester: 8, credits: 4 },
        { name: "Computer Vision", code: "CSE804", semester: 8, credits: 4 },
        { name: "Capstone Project", code: "CSE805", semester: 8, credits: 6 },
      ],
      "AI_DS": [
        // Semester 1-4: Foundation courses (similar to CSE/IT)
        { name: "Engineering Mathematics I", code: "AIDS101", semester: 1, credits: 4 },
        { name: "Physics", code: "AIDS102", semester: 1, credits: 4 },
        { name: "Chemistry", code: "AIDS103", semester: 1, credits: 4 },
        { name: "Programming in Python", code: "AIDS104", semester: 1, credits: 4 },
        { name: "Data Science Fundamentals", code: "AIDS105", semester: 1, credits: 3 },
        
        { name: "Engineering Mathematics II", code: "AIDS201", semester: 2, credits: 4 },
        { name: "Data Structures and Algorithms", code: "AIDS202", semester: 2, credits: 4 },
        { name: "Database Systems", code: "AIDS203", semester: 2, credits: 4 },
        { name: "Statistics and Probability", code: "AIDS204", semester: 2, credits: 4 },
        { name: "Data Visualization", code: "AIDS205", semester: 2, credits: 3 },
        
        { name: "Linear Algebra for Data Science", code: "AIDS301", semester: 3, credits: 4 },
        { name: "Machine Learning Fundamentals", code: "AIDS302", semester: 3, credits: 4 },
        { name: "Statistical Learning methods", code: "AIDS303", semester: 3, credits: 4 },
        { name: "Big Data Technologies", code: "AIDS304", semester: 3, credits: 4 },
        { name: "Data Mining", code: "AIDS305", semester: 3, credits: 3 },
        
        { name: "Advanced Machine Learning", code: "AIDS401", semester: 4, credits: 4 },
        { name: "Deep Learning", code: "AIDS402", semester: 4, credits: 4 },
        { name: "Time Series Analysis", code: "AIDS403", semester: 4, credits: 4 },
        { name: "Supervised Learning", code: "AIDS404", semester: 4, credits: 4 },
        { name: "Unsupervised Learning", code: "AIDS405", semester: 4, credits: 3 },
        
        { name: "Natural Language Processing", code: "AIDS501", semester: 5, credits: 4 },
        { name: "Computer Vision", code: "AIDS502", semester: 5, credits: 4 },
        { name: "Reinforcement Learning", code: "AIDS503", semester: 5, credits: 4 },
        { name: "MLOps and Model Deployment", code: "AIDS504", semester: 5, credits: 4 },
        { name: "Cloud Platforms for Data Science", code: "AIDS505", semester: 5, credits: 3 },
        
        { name: "Causal Inference", code: "AIDS601", semester: 6, credits: 4 },
        { name: "Anomaly Detection", code: "AIDS602", semester: 6, credits: 4 },
        { name: "Recommendation Systems", code: "AIDS603", semester: 6, credits: 4 },
        { name: "Data Engineering", code: "AIDS604", semester: 6, credits: 4 },
        { name: "Ethical AI and Responsible Data Science", code: "AIDS605", semester: 6, credits: 3 },
        
        { name: "Advanced Deep Learning", code: "AIDS701", semester: 7, credits: 4 },
        { name: "Generative Models and GANs", code: "AIDS702", semester: 7, credits: 4 },
        { name: "Graph Neural Networks", code: "AIDS703", semester: 7, credits: 4 },
        { name: "Federated Learning", code: "AIDS704", semester: 7, credits: 4 },
        { name: "Quantum Machine Learning", code: "AIDS705", semester: 7, credits: 3 },
        
        { name: "Industry Project on AI/DS", code: "AIDS801", semester: 8, credits: 4 },
        { name: "Research Methodology", code: "AIDS802", semester: 8, credits: 4 },
        { name: "Advanced Analytics", code: "AIDS803", semester: 8, credits: 4 },
        { name: "Data Governance and Security", code: "AIDS804", semester: 8, credits: 4 },
        { name: "Capstone Project", code: "AIDS805", semester: 8, credits: 6 },
      ],
      "AI_ML": [
        // Semester 1-4: Foundation
        { name: "Engineering Mathematics I", code: "AIML101", semester: 1, credits: 4 },
        { name: "Physics", code: "AIML102", semester: 1, credits: 4 },
        { name: "Chemistry", code: "AIML103", semester: 1, credits: 4 },
        { name: "Programming in Python", code: "AIML104", semester: 1, credits: 4 },
        { name: "AI and ML Fundamentals", code: "AIML105", semester: 1, credits: 3 },
        
        { name: "Engineering Mathematics II", code: "AIML201", semester: 2, credits: 4 },
        { name: "Data Structures for AI/ML", code: "AIML202", semester: 2, credits: 4 },
        { name: "Linear Algebra for ML", code: "AIML203", semester: 2, credits: 4 },
        { name: "Probability and Statistics", code: "AIML204", semester: 2, credits: 4 },
        { name: "Database Fundamentals", code: "AIML205", semester: 2, credits: 3 },
        
        { name: "Machine Learning Basics", code: "AIML301", semester: 3, credits: 4 },
        { name: "Supervised Learning Algorithms", code: "AIML302", semester: 3, credits: 4 },
        { name: "Unsupervised Learning", code: "AIML303", semester: 3, credits: 4 },
        { name: "Deep Learning Fundamentals", code: "AIML304", semester: 3, credits: 4 },
        { name: "Neural Networks", code: "AIML305", semester: 3, credits: 3 },
        
        { name: "Convolutional Neural Networks", code: "AIML401", semester: 4, credits: 4 },
        { name: "Recurrent Neural Networks", code: "AIML402", semester: 4, credits: 4 },
        { name: "Natural Language Processing", code: "AIML403", semester: 4, credits: 4 },
        { name: "Computer Vision Fundamentals", code: "AIML404", semester: 4, credits: 4 },
        { name: "Model Optimization", code: "AIML405", semester: 4, credits: 3 },
        
        { name: "Advanced NLP", code: "AIML501", semester: 5, credits: 4 },
        { name: "Advanced Computer Vision", code: "AIML502", semester: 5, credits: 4 },
        { name: "Reinforcement Learning", code: "AIML503", semester: 5, credits: 4 },
        { name: "Generative Models", code: "AIML504", semester: 5, credits: 4 },
        { name: "Transfer Learning", code: "AIML505", semester: 5, credits: 3 },
        
        { name: "Attention Mechanisms and Transformers", code: "AIML601", semester: 6, credits: 4 },
        { name: "Object Detection and Segmentation", code: "AIML602", semester: 6, credits: 4 },
        { name: "GANs and Image Synthesis", code: "AIML603", semester: 6, credits: 4 },
        { name: "Time Series Forecasting", code: "AIML604", semester: 6, credits: 4 },
        { name: "Model Deployment and MLOps", code: "AIML605", semester: 6, credits: 3 },
        
        { name: "Meta Learning and Few Shot Learning", code: "AIML701", semester: 7, credits: 4 },
        { name: "Graph Neural Networks", code: "AIML702", semester: 7, credits: 4 },
        { name: "Explainable AI", code: "AIML703", semester: 7, credits: 4 },
        { name: "Adversarial ML", code: "AIML704", semester: 7, credits: 4 },
        { name: "Cutting Edge Applications", code: "AIML705", semester: 7, credits: 3 },
        
        { name: "AI/ML Research Project", code: "AIML801", semester: 8, credits: 4 },
        { name: "Ethical AI and Fairness", code: "AIML802", semester: 8, credits: 4 },
        { name: "Robotics and Autonomous Systems", code: "AIML803", semester: 8, credits: 4 },
        { name: "Advanced Applications", code: "AIML804", semester: 8, credits: 4 },
        { name: "Capstone Project", code: "AIML805", semester: 8, credits: 6 },
      ],
      "DS": [
        // Semester 1-4: Foundation
        { name: "Engineering Mathematics I", code: "DS101", semester: 1, credits: 4 },
        { name: "Physics", code: "DS102", semester: 1, credits: 4 },
        { name: "Chemistry", code: "DS103", semester: 1, credits: 4 },
        { name: "Programming in Python", code: "DS104", semester: 1, credits: 4 },
        { name: "Data Science Basics", code: "DS105", semester: 1, credits: 3 },
        
        { name: "Engineering Mathematics II", code: "DS201", semester: 2, credits: 4 },
        { name: "Data Structures", code: "DS202", semester: 2, credits: 4 },
        { name: "Statistics for Data Science", code: "DS203", semester: 2, credits: 4 },
        { name: "Database Design", code: "DS204", semester: 2, credits: 4 },
        { name: "Data Wrangling", code: "DS205", semester: 2, credits: 3 },
        
        { name: "Linear Algebra", code: "DS301", semester: 3, credits: 4 },
        { name: "Statistical Analysis", code: "DS302", semester: 3, credits: 4 },
        { name: "Data Visualization", code: "DS303", semester: 3, credits: 4 },
        { name: "Big Data Fundamentals", code: "DS304", semester: 3, credits: 4 },
        { name: "Data Mining", code: "DS305", semester: 3, credits: 3 },
        
        { name: "Machine Learning for Data Science", code: "DS401", semester: 4, credits: 4 },
        { name: "Predictive Modeling", code: "DS402", semester: 4, credits: 4 },
        { name: "Time Series Analysis", code: "DS403", semester: 4, credits: 4 },
        { name: "A/B Testing and Experimentation", code: "DS404", semester: 4, credits: 4 },
        { name: "Data Analysis Tools", code: "DS405", semester: 4, credits: 3 },
        
        { name: "Advanced Machine Learning", code: "DS501", semester: 5, credits: 4 },
        { name: "Deep Learning for Data Science", code: "DS502", semester: 5, credits: 4 },
        { name: "Recommendation Systems", code: "DS503", semester: 5, credits: 4 },
        { name: "Causal Inference", code: "DS504", semester: 5, credits: 4 },
        { name: "Data Engineering Basics", code: "DS505", semester: 5, credits: 3 },
        
        { name: "Advanced Statistical Methods", code: "DS601", semester: 6, credits: 4 },
        { name: "Bayesian Methods", code: "DS602", semester: 6, credits: 4 },
        { name: "NLP for Analytics", code: "DS603", semester: 6, credits: 4 },
        { name: "Cloud Data Platforms", code: "DS604", semester: 6, credits: 4 },
        { name: "Data Ethics and Privacy", code: "DS605", semester: 6, credits: 3 },
        
        { name: "Advanced Analytics", code: "DS701", semester: 7, credits: 4 },
        { name: "Geospatial Data Analysis", code: "DS702", semester: 7, credits: 4 },
        { name: "Network Analysis", code: "DS703", semester: 7, credits: 4 },
        { name: "Streaming Data Analysis", code: "DS704", semester: 7, credits: 4 },
        { name: "Domain-specific Applications", code: "DS705", semester: 7, credits: 3 },
        
        { name: "Data Science Project", code: "DS801", semester: 8, credits: 4 },
        { name: "Data Storytelling", code: "DS802", semester: 8, credits: 4 },
        { name: "Scalable Data Science", code: "DS803", semester: 8, credits: 4 },
        { name: "Business Analytics", code: "DS804", semester: 8, credits: 4 },
        { name: "Capstone Project", code: "DS805", semester: 8, credits: 6 },
      ],
    };

    let totalAdded = 0;

    for (const [branchId, subjects] of Object.entries(branchSubjects)) {
      const branch = branches.find(b => b.branchId === branchId);
      if (!branch) {
        console.log(`Branch ${branchId} not found, skipping...`);
        continue;
      }

      // Clear existing subjects for this branch
      await subjectModel.deleteMany({ branch: branch._id });

      // Add branch reference to each subject
      const subjectsWithBranch = subjects.map(subject => ({
        ...subject,
        branch: branch._id,
      }));

      await subjectModel.insertMany(subjectsWithBranch);
      console.log(`✓ ${branchId}: ${subjects.length} subjects added`);
      
      totalAdded += subjects.length;
    }

    console.log(`\n✓ Total subjects added across all branches: ${totalAdded}`);
    console.log("\nSubject seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding subjects:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedAllBranchesSubjects();
