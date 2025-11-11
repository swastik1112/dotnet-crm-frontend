import axios from "axios";

const API_URL = "http://localhost:5000/api/deals";

export const getDeals = () => axios.get(API_URL);
export const getDealById = (id) => axios.get(`${API_URL}/${id}`);
export const createDeal = (data) => axios.post(API_URL, data);
export const updateDeal = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteDeal = (id) => axios.delete(`${API_URL}/${id}`);
