import axios from "axios";

const BASE_URL = "http://localhost:8086/api/users";

export const getUsers = () => axios.get(BASE_URL);

export const addUserApi = (name) =>
  axios.post(BASE_URL, { name });

export const deleteUserApi = (id) =>
  axios.delete(`${BASE_URL}/${id}`);