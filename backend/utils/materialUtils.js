const Material = require("../models/material.model");
const Subject = require("../models/subject.model");
const Branch = require("../models/branch.model");

/**
 * Get materials organized by semester for a specific branch
 * @param {String} branchId - MongoDB ObjectId or branchId code
 * @returns {Object} Materials organized by semester
 */
const getMaterialsByBranchAndSemester = async (branchId) => {
  try {
    // Find branch by ID or branchId code
    let branch = await Branch.findById(branchId);
    if (!branch) {
      branch = await Branch.findOne({ branchId: branchId });
    }

    if (!branch) {
      return { error: "Branch not found" };
    }

    // Get all materials for this branch, populated with subject and faculty info
    const materials = await Material.find({ branch: branch._id })
      .populate("subject")
      .populate("faculty", "firstName lastName email designation")
      .sort({ semester: 1, "subject.code": 1 });

    // Organize by semester
    const materialsBySemester = {};

    for (let sem = 1; sem <= 8; sem++) {
      const semMaterials = materials.filter(m => m.semester === sem);

      if (semMaterials.length > 0) {
        // Group by subject
        const bySubject = {};
        
        semMaterials.forEach(material => {
          const subjectCode = material.subject.code;
          if (!bySubject[subjectCode]) {
            bySubject[subjectCode] = {
              subjectName: material.subject.name,
              subjectCode: subjectCode,
              materials: [],
            };
          }
          
          bySubject[subjectCode].materials.push({
            _id: material._id,
            title: material.title,
            type: material.type,
            faculty: material.faculty,
            uploadedAt: material.createdAt,
          });
        });

        materialsBySemester[`Semester ${sem}`] = bySubject;
      }
    }

    return {
      branch: {
        id: branch._id,
        name: branch.name,
        code: branch.branchId,
      },
      totalMaterials: materials.length,
      materialsBySemester: materialsBySemester,
    };
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Get materials for all branches organized by semester
 * @returns {Object} Materials for all branches organized by semester
 */
const getMaterialsForAllBranchesBySemester = async () => {
  try {
    const branches = await Branch.find();
    const allBranchesMaterials = {};

    for (const branch of branches) {
      const materials = await Material.find({ branch: branch._id })
        .populate("subject")
        .populate("faculty", "firstName lastName")
        .sort({ semester: 1 });

      if (materials.length > 0) {
        const materialsBySemester = {};

        for (let sem = 1; sem <= 8; sem++) {
          const semMaterials = materials.filter(m => m.semester === sem);
          if (semMaterials.length > 0) {
            materialsBySemester[`Semester ${sem}`] = semMaterials.length;
          }
        }

        allBranchesMaterials[branch.name] = {
          code: branch.branchId,
          totalMaterials: materials.length,
          materialsBySemester: materialsBySemester,
        };
      }
    }

    return allBranchesMaterials;
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Get materials for a specific semester across all branches
 * @param {Number} semester - Semester number (1-8)
 * @returns {Object} Materials grouped by branch for the semester
 */
const getMaterialsBySemester = async (semester) => {
  try {
    if (semester < 1 || semester > 8) {
      return { error: "Invalid semester. Must be between 1 and 8." };
    }

    const materials = await Material.find({ semester: semester })
      .populate("branch")
      .populate("subject")
      .populate("faculty", "firstName lastName designation")
      .sort("branch.name");

    const materialsByBranch = {};

    materials.forEach(material => {
      const branchName = material.branch.name;
      
      if (!materialsByBranch[branchName]) {
        materialsByBranch[branchName] = {
          branchCode: material.branch.branchId,
          materials: [],
        };
      }

      materialsByBranch[branchName].materials.push({
        _id: material._id,
        title: material.title,
        subject: material.subject.name,
        type: material.type,
        faculty: material.faculty,
      });
    });

    return {
      semester: `Semester ${semester}`,
      totalMaterials: materials.length,
      materialsByBranch: materialsByBranch,
    };
  } catch (error) {
    return { error: error.message };
  }
};

/**
 * Get materials count summary for all branches and semesters
 * @returns {Object} Count of materials by branch and semester
 */
const getMaterialsSummary = async () => {
  try {
    const branches = await Branch.find();
    const summary = {};

    for (const branch of branches) {
      const materials = await Material.find({ branch: branch._id });
      
      if (materials.length > 0) {
        const bySemester = {};
        
        for (let sem = 1; sem <= 8; sem++) {
          const count = materials.filter(m => m.semester === sem).length;
          if (count > 0) {
            bySemester[`Semester ${sem}`] = count;
          }
        }

        summary[branch.name] = {
          code: branch.branchId,
          totalMaterials: materials.length,
          bySemester: bySemester,
        };
      }
    }

    return summary;
  } catch (error) {
    return { error: error.message };
  }
};

module.exports = {
  getMaterialsByBranchAndSemester,
  getMaterialsForAllBranchesBySemester,
  getMaterialsBySemester,
  getMaterialsSummary,
};
