import api from "./axios";

export const getConnectedClient = () =>
  api.get("/api/client/me");

// ✅ EXISTANT (ne pas supprimer si tu l’utilises)
export const getClients = () =>
  api.get("/api/client");

// ✅ AJOUT (OBLIGATOIRE pour AddClient)
export const createClient = (client) =>
  api.post("/api/client", client);