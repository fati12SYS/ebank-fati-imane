import api from "./axios";

// ✅ Dashboard CLIENT (existant)
export const getDashboard = (rib) =>
  api.get(`/dashboard/${rib}`);

// ✅ Dashboard AGENT (nouveau)
export const getAgentDashboard = () =>
  api.get("/api/agent/dashboard");

