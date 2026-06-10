import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";

import NotFound from "../pages/NotFound";

import Home from "../pages/Home";
import HrDashboard from "../pages/HrDashboard";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import Login from "../components/auth/LoginCard";
import Register from "../components/auth/Register";
import CreateEmployee from "../components/employee/CreateEmployee";
import HrLayout from "./layouts/HrLayout";
import EmployeeLayout from "./layouts/EmployeeLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/employee-home",
        element: <EmployeeLayout />,
        children: [
          {
            index: true,
            element: <EmployeeDashboard />,
          },
        ],
      },

      {
        path: "/hr-home",
        element: <HrLayout />,
        children: [
          {
            index: true,
            element: <HrDashboard />,
          },
          {
            path: "create-employee",
            element: <CreateEmployee />,
          },
        ],
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
