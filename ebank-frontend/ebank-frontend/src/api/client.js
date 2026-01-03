import api from "./axios";

// client connecté
export const getConnectedClient = () =>
  api.get("/api/client/me");

// liste des clients (agent)
export const getClients = () =>
  api.get("/api/client");

// création client (agent)
export const createClient = (client) =>
  api.post("/api/client", client);
