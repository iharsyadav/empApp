import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/user", userRoutes);

app.use("/api/employee", employeeRoutes);

export default app;