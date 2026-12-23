
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5163/api"
});

export const getRequesters = () => API.get("/requesters");
export const createRequester = (d) => API.post("/requesters", d);
export const deleteRequester = (id) => API.delete(`/requesters/${id}`);

export const getIdeas = () => API.get("/ideas");
export const createIdea = (data) => API.post("/ideas", data);
// Remplace la ligne 14 par celle-ci :
export const transformIdea = (id) => API.post(`/ideas/transform/${id}`);
// Dans api.js (ligne 15 ou 16)
export const updateIdea = (id, data) => API.put(`/ideas/${id}`, data);
// Ta nouvelle fonction delete corrigée
export const deleteIdea = (id) => API.delete(`/ideas/${id}`);

// Correction de la route pour correspondre au backend : transform/{id}
// export const transformIdea = (id) => axios.post(`${API_URL}/ideas/transform/${id}`);

export const getProjects = () => API.get("/projects");
export const createProject = (d) => API.post("/projects", d);
export const updateProject = (id, data) => API.put(`/projects/${id}`, data);

export const getResources = () => API.get("/resources");
export const createResource = (d) => API.post("/resources", d);

export const getTasks = () => API.get("/tasks");
export const createTask = (data) => API.post("/tasks", data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

export default API;