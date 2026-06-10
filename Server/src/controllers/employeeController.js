import Employee from "../models/Employee.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
// ======================================
// GET ALL EMPLOYEES
// ======================================
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// ======================================
// CREATE EMPLOYEE
// ======================================
export const createEmployee = async (req, res) => {
  try {
    // CHECK EMAIL
    const existingUser = await User.findOne({
      email: req.body.email,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }
    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    // CREATE USER
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      role: req.body.role,
    });

    // CREATE EMPLOYEE
    const employee = await Employee.create({
      userId: user._id,
      employeeId: req.body.employeeId,
      fullName: req.body.fullName,
      department: req.body.department,
      designation: req.body.designation,
    });

    const populatedEmployee = await Employee.findById(employee._id).populate(
      "userId",
      "name email",
    );

    res.status(201).json({
      success: true,

      employee: populatedEmployee,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
// ======================================
// UPDATE EMPLOYEE
// ======================================
export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,

      req.body,

      {
        new: true,
      },
    );

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// DELETE EMPLOYEE
// ======================================
export const deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Employee Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


export const getEmployeeProfile = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      userId: req.params.userId,
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const user = await User.findById(employee.userId)
      .select("-password");

    res.json({
      employee,
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};