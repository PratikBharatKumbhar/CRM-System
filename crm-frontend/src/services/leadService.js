import api from "./api";

export const getAllLeads = () => {
    return api.get("/leads");
};

export const addLead = (lead) => {
    return api.post("/leads", lead);
};

export const updateLead = (id, lead) => {
    return api.put(`/leads/${id}`, lead);
};

export const deleteLead = (id) => {
    return api.delete(`/leads/${id}`);
};