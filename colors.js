const StudentService = require('../services/studentService');

exports.createStudent = async (req, res) => {
  try {
    const student = await StudentService.createStudent(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await StudentService.getAllStudents();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await StudentService.getStudentById(req.params.id);
    res.status(200).json(student);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const student = await StudentService.updateStudent(req.params.id, req.body);
    res.status(200).json(student);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await StudentService.deleteStudent(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.getTopStudentByPoints = async (req, res) => {
  try {
    const students = await StudentService.getTopStudentByPoints();
    res.status(200).json(students);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.getStudentStats = async (req, res) => {
  try {
    const stats = await StudentService.getDashboardStats();
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
