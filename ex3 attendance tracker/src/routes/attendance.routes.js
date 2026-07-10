import express from "express";
import {
  postMarkAttendance,
  getStudentAttendanceByDate,
  getClassAttendance,
  getStudentAttendanceSummary,
} from "../controller/attendanceController.js";

const router = express.Router();

router.post('/attendance', postMarkAttendance);
router.get('/attendance', getStudentAttendanceByDate);
router.get('/classes/:id/attendance', getClassAttendance);
router.get('/students/:id/attendance', getStudentAttendanceSummary);

export default router;