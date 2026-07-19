import api from "./api";

export const getAllOpportunities = () =>
    api.get("/opportunities");

export const addOpportunity = (opportunity) =>
    api.post("/opportunities", opportunity);

export const updateOpportunity = (id, opportunity) =>
    api.put(`/opportunities/${id}`, opportunity);

export const deleteOpportunity = (id) =>
    api.delete(`/opportunities/${id}`);