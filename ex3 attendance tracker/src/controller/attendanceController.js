import {
  markAttendance,
  getAttendanceForStudentOnDate,
  getAttendanceForClass,
  getAttendanceSummaryForStudent,
} from "../model/queries.js";

// POST /attendance?studentId=1&classId=1&date=2025-06-17&status=present
export async function postMarkAttendance(req, res) {
  try {
    const { studentId, classId, date, status } = req.query;
    if (!studentId || !classId || !date) {
      return res.status(400).json({ error: 'studentId, classId and date are required' });
    }
    const record = await markAttendance(studentId, classId, date, status);
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /attendance?studentId=1&date=2025-06-17
export async function getStudentAttendanceByDate(req, res) {
  try {
    const { studentId, date } = req.query;
    if (!studentId || !date) {
      return res.status(400).json({ error: 'studentId and date are required' });
    }
    const records = await getAttendanceForStudentOnDate(studentId, date);
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /classes/:id/attendance
export async function getClassAttendance(req, res) {
  try {
    const records = await getAttendanceForClass(req.params.id);
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /students/:id/attendance
export async function getStudentAttendanceSummary(req, res) {
  try {
    const { summary, records } = await getAttendanceSummaryForStudent(req.params.id);
    res.json({ summary, records });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}