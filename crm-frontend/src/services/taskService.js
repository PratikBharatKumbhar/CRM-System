import api from "./api";

export const getAllTasks = () =>
    api.get("/tasks");

export const addTask = (task) =>
    api.post("/tasks", task);

export const updateTask = (id, task) =>
    api.put(`/tasks/${id}`, task);

export const deleteTask = (id) =>
    api.delete(`/tasks/${id}`);