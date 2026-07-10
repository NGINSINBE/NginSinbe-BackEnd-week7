import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const Student = sequelize.define('Student', {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
});

export default Student;
