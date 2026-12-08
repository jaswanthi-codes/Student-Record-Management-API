
const db = require("../config/db");

// 1. Add Student
exports.addStudent = (req, res) => {

    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = "INSERT INTO students (name, email, phone) VALUES (?, ?, ?)";

    db.query(sql, [name, email, phone], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error adding student",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Student added successfully",
            studentId: result.insertId
        });

    });
};


// 2. Get All Students
exports.getAllStudents = (req, res) => {

    const sql = "SELECT * FROM students";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error fetching students",
                error: err.message
            });
        }

        res.status(200).json({
            message: "Students fetched successfully",
            students: result
        });

    });
};


// 3. Get Student By ID
exports.getStudentById = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error fetching student",
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student: result[0]
        });

    });
};


// 4. Update Student
exports.updateStudent = (req, res) => {

    const id = req.params.id;
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = "UPDATE students SET name = ?, email = ?, phone = ? WHERE id = ?";

    db.query(sql, [name, email, phone, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error updating student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found or no changes made"
            });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });

    });
};


// 5. Delete Student
exports.deleteStudent = (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Error deleting student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    });
};
