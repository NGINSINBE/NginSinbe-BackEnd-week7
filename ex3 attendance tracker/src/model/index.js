import sequelize from "../database/database.js";
import Student from "./Student.js";
import Class from "./Class.js";
import AttendanceRecord from "./AttendanceRecord.js";

// relationship


Student.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Student);

Class.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Class);

export { sequelize, Student, Class, AttendanceRecord };
