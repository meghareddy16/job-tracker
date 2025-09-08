import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/jobs';

export const getAllJobs = () => axios.get(API_BASE_URL);
export const getJobById = (id) => axios.get(`${API_BASE_URL}/${id}`);
export const createJob = (job) => axios.post(API_BASE_URL, job);
export const updateJob = (id, job) => axios.put(`${API_BASE_URL}/${id}`, job);
export const deleteJob = (id) => axios.delete(`${API_BASE_URL}/${id}`);

