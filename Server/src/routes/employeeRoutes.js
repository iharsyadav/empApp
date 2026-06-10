import express from "express";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeProfile,
} from "../controllers/employeeController.js";

const router = express.Router();

// PROFILE FIRST
router.get("/profile/:userId", getEmployeeProfile);

// THEN GENERIC ROUTES
router.get("/", getEmployees);
router.post("/", createEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

export default router;