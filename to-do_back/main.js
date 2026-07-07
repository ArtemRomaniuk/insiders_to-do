import "dotenv/config";
import express from "express";
import cors from "cors";
import sequelize from "./src/config/database.js";
import "./src/models/index.js";
import authRoutes from "./src/routes/authRoutes.js";
import taskRoutes from "./src/routes/taskRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

try {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  app.listen(process.env.PORT, () =>
    console.log(`http://localhost:${process.env.PORT}`),
  );
} catch (e) {
  console.error(e.message);
}
