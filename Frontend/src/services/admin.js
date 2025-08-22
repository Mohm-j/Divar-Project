import API from "../configs/api";

export const addCategory = (data) => API.post("category", data);

export const getCategory = () => API.get("category");

export const deleteCategory = (id) => API.delete(`category/${id}`);
