import express from "express";
import { sequelize } from "../src/model/index.js";
import attendanceRoutes from "./routes/attendance.routes.js";

const app = express();
app.use(express.json());

app.use(attendanceRoutes);

const PORT = 3000;

async function start() {
  await sequelize.sync(); // use { force: true } only when you want to reset tables
  app.listen(PORT, () => console.log(`Attendance API running on http://localhost:${PORT}`));
}

start();
