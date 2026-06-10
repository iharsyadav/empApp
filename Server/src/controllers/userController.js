import User from "../models/User.js";
import bcrypt from "bcryptjs";
import Employee from "../models/Employee.js";

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // CHECK USER
    const userExists = await User.findOne({
      email,
    });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LOGIN

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const employee = await Employee.findOne({
      userId: user._id,
    });

    console.log("LOGIN USER ID =>", user._id);
    console.log("EMPLOYEE FOUND =>", employee);
    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,

      employeeId: employee?.employeeId,
      fullName: employee?.fullName,
      department: employee?.department,
      designation: employee?.designation,
      seniority: employee?.seniority,
      employmentType: employee?.employmentType,
      salary: employee?.salary,
      phone: employee?.phone,
      address: employee?.address,
      status: employee?.status,
      profileImage: employee?.profileImage,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
