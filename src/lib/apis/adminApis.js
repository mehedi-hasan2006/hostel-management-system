import { apiRequest } from "./defaultApi";

export const getAllStudentData = async () => {
  return apiRequest("/students");
};
