
const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");

// Add Student API
router.post("/", studentController.addStudent);

// Get All Students API
router.get("/", studentController.getAllStudents);

// Get Student By ID API
router.get("/:id", studentController.getStudentById);

// Update Student API
router.put("/:id", studentController.updateStudent);

// Delete Student API
router.delete("/:id", studentController.deleteStudent);

module.exports = router;
