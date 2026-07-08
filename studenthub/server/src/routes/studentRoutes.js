import express from 'express';
import { StudentService } from '../services/StudentService.js';
import { authenticateToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();
const studentService = new StudentService();

// Protect all student routes (requires login)
router.use(authenticateToken);

// Add Student - POST /api/students  (Admin only)
router.post('/', isAdmin, async (req, res) => {
  try {
    const student = await studentService.addStudent(req.body);
    res.status(201).json({
      success: true,
      message: "Student added successfully",
      student
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Get All Students - GET /api/students
router.get('/', async (req, res) => {
  try {
    const students = await studentService.getAllStudents();
    res.json({ success: true, students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get One Student - GET /api/students/:id
router.get('/:id', async (req, res) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update Student - PUT /api/students/:id
router.put('/:id', async (req, res) => {
  try {
    const student = await studentService.updateStudent(req.params.id, req.body);
    res.json({ success: true, message: "Student updated", student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete Student - DELETE /api/students/:id
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    await studentService.deleteStudent(req.params.id);
    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

export default router;