import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const AttendanceRecord = sequelize.define('AttendanceRecord', {
  date: DataTypes.DATEONLY,                     
  status: {                                       
    type: DataTypes.ENUM('present', 'absent', 'late'),
    defaultValue: 'present',
  },
});

export default AttendanceRecord;
