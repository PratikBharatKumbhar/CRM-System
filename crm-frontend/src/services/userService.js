import api from "./api";

export const getAllUsers = () => {
    return api.get("/users");
};

export const getUserById = (id) => {
    return api.get(`/users/${id}`);
};

export const updateUser = (id, user) => {
    return api.put(`/users/${id}`, user);
};

export const deleteUser = (id) => {
    return api.delete(`/users/${id}`);
};