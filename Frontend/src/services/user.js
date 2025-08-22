import API from "../configs/api";

export const getProfile = async () => {
  const { data } = await API.get("user/whoami");
  return data;
};

export const getPost = async () => {
  const { data } = await API.get("post/my");
  return data;
};

export const getPostById = async (id) => {
  const { data } = await API.get(`/post/${id}`);
  return data;
};

export const getAllPost = async () => {
  const { data } = await API.get("");
  return data;
};

export const addPost = async (formData) => {
  const { data } = await API.post("post/create", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deletePost = async (id) => await API.delete(`/post/delete/${id}`);
