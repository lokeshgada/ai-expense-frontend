import axios from "axios";

const API_BASE_URL = "http://localhost:7071/api/expenses";

export const getAllExpenses = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const addExpense = async (expense) => {
  const response = await axios.post(API_BASE_URL, expense);
  return response.data;
};

export const deleteExpense = async (id) => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};

export const generateAiSummary = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}/ai-summary`);
  return response.data;
};