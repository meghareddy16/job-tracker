import axios from "axios";

const API_BASE_URL = "http://localhost:8080/auth";

export const login = async (credentials) => {
  const response = await axios.post(`${API_BASE_URL}/login`, credentials);
  console.log(response);
  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }console.log(response.data);
  return response.data;
};

// export const login = async (userData) => {
//   return axios.post(`${API_BASE_URL}/login`, userData);
// }; 

export const register = async (userData) => {
  return axios.post(`${API_BASE_URL}/register`, userData);
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const getToken = () => {
  return localStorage.getItem("token");
};
