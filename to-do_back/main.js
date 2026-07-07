import "dotenv/config";
import express from "express";
import cors from "cors";
import sequelize from "./src/config/database.js";
import "./src/models/index.js";

const app = express();

app.use(cors());
app.use(express.json());

try {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  app.listen(process.env.PORT, () =>
    console.log(`http://localhost:${process.env.PORT}`),
  );
} catch (e) {
  console.error(e.message);
}
