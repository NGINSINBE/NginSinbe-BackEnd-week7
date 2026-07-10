import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const Class = sequelize.define('Class', {
  name: DataTypes.STRING, 
  subject: DataTypes.STRING,
});

export default Class;
