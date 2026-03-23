# Material Management - All Branches Semester-wise Overview

## Summary Statistics

### Total Materials Added: 600

- **Information Technology (IT):** 120 materials (40 subjects × 3 materials per subject)
- **Computer Science and Engineering (CSE):** 120 materials
- **AI & Data Science (AI_DS):** 120 materials
- **AI & Machine Learning (AI_ML):** 120 materials
- **Data Science (DS):** 120 materials

---

## Material Distribution by Branch and Semester

### Information Technology (IT)
- **Branch Code:** IT
- **Total Materials:** 120
- **Per Semester:** 15 materials (Semester 1-8)
- **Faculty:** Anthoni V (anthoni123@gmail.com)

**Subjects Covered by Semester:**
- **Sem 1:** Programming in C, Mathematics I, Physics, Chemistry, Digital Logic
- **Sem 2:** Java OOP, Data Structures, DBMS, Web Dev, Mathematics II
- **Sem 3:** Algorithms, OS, Networks, Python, Software Engineering
- **Sem 4:** Compiler Design, Advanced DB, Web Tech, Discrete Math, Mobile Dev
- **Sem 5:** AI, ML, Cloud Computing, Cybersecurity, Advanced Web Dev
- **Sem 6:** System Design, DevOps, Data Science, IoT, Information Security
- **Sem 7:** Big Data, Blockchain, Microservices, Advanced ML, Deep Learning
- **Sem 8:** Project Management, EAI, NLP, Computer Vision, Capstone

---

### Computer Science and Engineering (CSE)
- **Branch Code:** CSE
- **Total Materials:** 120
- **Per Semester:** 15 materials (Semester 1-8)
- **Faculty:** 
  - Dr. Ravi Shankar (Associate Professor)
  - Neha Verma (Assistant Professor)

**Subjects Covered by Semester:**
- **Sem 1:** Programming in C, Mathematics I, Physics, Chemistry, Digital Logic
- **Sem 2:** OOP, Data Structures, DBMS, Web Development, Mathematics II
- **Sem 3:** Algorithms, OS, Networks, Discrete Math, Software Engineering
- **Sem 4:** Compiler Design, Advanced DB, Web Tech, Microprocessors, Mobile Dev
- **Sem 5:** AI, ML, Cloud Computing, Cybersecurity, Advanced Web Dev
- **Sem 6:** System Design, DevOps, Data Science, IoT, Information Security
- **Sem 7:** Big Data, Blockchain, Microservices, Advanced ML, Deep Learning
- **Sem 8:** Project Management, EAI, NLP, Computer Vision, Capstone

---

### AI & Data Science (AI_DS)
- **Branch Code:** AI_DS
- **Total Materials:** 120
- **Per Semester:** 15 materials (Semester 1-8)
- **Faculty:**
  - Dr. Anand Sharma (Associate Professor)
  - Swati Gupta (Assistant Professor)

**Focus Areas:**
- **Sem 1-2:** Foundation in Mathematics, Programming, Data Science Basics
- **Sem 3-4:** Machine Learning, Deep Learning, Statistical Methods
- **Sem 5-6:** Advanced ML, NLP, Computer Vision, Data Engineering
- **Sem 7-8:** Advanced Model Development, GANs, Reinforcement Learning, Ethics

---

### AI & Machine Learning (AI_ML)
- **Branch Code:** AI_ML
- **Total Materials:** 120
- **Per Semester:** 15 materials (Semester 1-8)
- **Faculty:**
  - Prof. Vikram Singh (Professor)
  - Divya Mishra (Assistant Professor)

**Focus Areas:**
- **Sem 1-2:** Foundation Courses, Linear Algebra for ML, Probability
- **Sem 3-4:** Machine Learning, Neural Networks, Deep Learning Basics
- **Sem 5-6:** Advanced DL, NLP, Computer Vision, Transformers
- **Sem 7-8:** Cutting Edge Applications, Robotics, Ethical AI

---

### Data Science (DS)
- **Branch Code:** DS
- **Total Materials:** 120
- **Per Semester:** 15 materials (Semester 1-8)
- **Faculty:**
  - Dr. Suresh Patel (Associate Professor)
  - Meera Iyer (Assistant Professor)

**Focus Areas:**
- **Sem 1-2:** Foundation, Statistics, Data Wrangling
- **Sem 3-4:** Machine Learning, Predictive Modeling, Time Series
- **Sem 5-6:** Advanced Methods, Recommendation Systems, Analytics
- **Sem 7-8:** Industry Projects, Storytelling, Advanced Analytics

---

## Material Types Available

Each subject typically has materials in the following categories:

1. **Notes** - Comprehensive subject notes and concepts
2. **Assignments** - Practical assignments and projects
3. **Syllabus** - Course outline and learning objectives

---

## API Endpoints for Retrieving Materials by Semester

### Get Materials for Specific Branch by Semester
```
GET /api/materials?branch=IT&semester=1
```
**Returns:** All materials for IT branch, Semester 1

### Get All Materials by Semester (All Branches)
```
GET /api/materials?semester=1
```
**Returns:** All materials for Semester 1 across all branches

### Get All Materials for a Branch
```
GET /api/materials?branch=CSE
```
**Returns:** All materials with semester organization for CSE branch

### Filter by Type
```
GET /api/materials?type=notes
GET /api/materials?type=assignment
GET /api/materials?type=syllabus
```
**Returns:** Filtered materials by type

---

## Utility Functions for Material Queries

The system includes utility functions in `utils/materialUtils.js`:

### 1. Get Materials by Branch and Semester
```javascript
getMaterialsByBranchAndSemester(branchId)
```
Returns materials organized by semester for a specific branch.

### 2. Get All Branches Materials Summary
```javascript
getMaterialsForAllBranchesBySemester()
```
Returns material count summary for all branches.

### 3. Get Materials for Specific Semester (All Branches)
```javascript
getMaterialsBySemester(semester)
```
Returns materials for a specific semester grouped by branch.

### 4. Get Overall Summary
```javascript
getMaterialsSummary()
```
Returns complete material statistics for all branches and semesters.

---

## Seeder Scripts Available

### Individual Branch Seeders
- `npm run seed-subjects` - Seed IT subjects only
- `npm run seed-materials` - Seed IT materials only

### All Branches Seeders
- `npm run seed-all-subjects` - Seed subjects for all major branches
- `npm run seed-all-faculty` - Seed faculty for all major branches
- `npm run seed-all-materials` - Seed materials for all major branches

---

## Total Course Structure

- **Branches Covered:** 5 (IT, CSE, AI_DS, AI_ML, DS)
- **Total Subjects:** 200 (40 per branch × 5 branches)
- **Total Semesters:** 8 (per branch)
- **Total Materials:** 600 (120 per branch)
- **Material Types:** 3 (Notes, Assignments, Syllabus)
- **Faculty Members:** 10 (2 per branch for CS-based branches + 1 IT existing)

---

## Features

✓ Materials organized by semester for easy access
✓ Subject-wise material grouping
✓ Faculty-specific material uploads
✓ Multiple material types (notes, assignments, syllabus)
✓ Comprehensive subject coverage across all semesters
✓ Support for all major CS/IT branches
✓ Scalable seeding mechanism for new branches
✓ Easy query utilities for material retrieval

---

## Next Steps

To further enhance the material management system:

1. **Upload Real Materials** - Replace dummy file names with actual PDF/document uploads
2. **Add More Branches** - Extend to other engineering disciplines (EEE, Civil, Mechanical, etc.)
3. **Implement Search** - Add full-text search for materials
4. **Version Control** - Track material versions and updates
5. **Access Control** - Restrict materials by user role and enrollment
6. **Download Analytics** - Track which materials are most accessed
7. **Material Reviews** - Allow students to rate and review materials
8. **Integration** - Connect with learning management systems

---

Generated: February 10, 2026
