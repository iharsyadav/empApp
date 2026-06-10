import { apiClient } from "../api/apiClient";

import { ENDPOINTS } from "../api/endpoints";



// ======================================
// GET EMPLOYEES
// ======================================
export const getEmployees = async () => {

  return await apiClient(
    ENDPOINTS.EMPLOYEE.GET_ALL
  );
};



// ======================================
// CREATE EMPLOYEE
// ======================================
export const createEmployee = async (
  employeeData
) => {

  return await apiClient(
    ENDPOINTS.EMPLOYEE.CREATE,
    {
      method: "POST",

      body: JSON.stringify(
        employeeData
      ),
    }
  );
};



// ======================================
// UPDATE EMPLOYEE
// ======================================
export const updateEmployee = async (
  id,
  updatedData
) => {

  return await apiClient(
    `${ENDPOINTS.EMPLOYEE.UPDATE}/${id}`,
    {
      method: "PUT",

      body: JSON.stringify(
        updatedData
      ),
    }
  );
};



// ======================================
// DELETE EMPLOYEE
// ======================================
export const deleteEmployee = async (
  id
) => {

  return await apiClient(
    `${ENDPOINTS.EMPLOYEE.DELETE}/${id}`,
    {
      method: "DELETE",
    }
  );
};