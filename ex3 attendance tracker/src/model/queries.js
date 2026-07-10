import { Student, Class, AttendanceRecord } from "./index.js";
//Q3


// Mark attendance for a student in a class on a given date
export async function markAttendance(studentId, classId, date, status = 'present') {
  const [record, created] = await AttendanceRecord.findOrCreate({
    where: { StudentId: studentId, ClassId: classId, date },
    defaults: { status },
  });

  if (!created) {
    record.status = status;
    await record.save();
  }

  return record;
}

// Get attendance for a student on a specific date
export async function getAttendanceForStudentOnDate(studentId, date) {
  return AttendanceRecord.findAll({
    where: { StudentId: studentId, date },
    include: [Class],
  });
}

// List attendance for all students in a class
export async function getAttendanceForClass(classId) {
  return AttendanceRecord.findAll({
    where: { ClassId: classId },
    include: [Student],
    order: [['date', 'ASC']],
  });
}

// Get attendance summary for a student (counts by status across all classes)
export async function getAttendanceSummaryForStudent(studentId) {
  const records = await AttendanceRecord.findAll({
    where: { StudentId: studentId },
    include: [Class],
  });

  const summary = { present: 0, absent: 0, late: 0, total: records.length };
  records.forEach(r => { summary[r.status] += 1; });

  return { summary, records };
}