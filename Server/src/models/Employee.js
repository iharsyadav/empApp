import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    // LINK USER
    userId: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,
    },

    employeeId: {
      type: String,

      required: true,
    },

    fullName: {
      type: String,

      required: true,
    },

    department: {
      type: String,

      required: true,
    },

    designation: {
      type: String,

      required: true,
    },

    seniority: {
      type: String,

      enum: ["Junior", "Mid", "Senior", "Lead"],

      default: "Junior",
    },

    employmentType: {
      type: String,

      enum: ["Full Time", "Part Time", "Intern"],

      default: "Full Time",
    },

    salary: {
      type: Number,

      default: 0,
    },

    joiningDate: {
      type: Date,

      default: Date.now,
    },

    phone: {
      type: String,

      default: "",
    },

    address: {
      type: String,

      default: "",
    },

    profileImage: {
      type: String,

      default: "",
    },

    status: {
      type: String,

      enum: ["Active", "Inactive"],

      default: "Active",
    },
  },
  {
    timestamps: true,
  },
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
