import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// AUTH
import Login from "./pages/Login";

// CLIENT
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";

// AGENT
import AgentDashboard from "./pages/agent/agentDashboard";
import AddClient from "./pages/agent/AddClient";
import CreateAccount from "./pages/agent/CreateAccount";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* CLIENT */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transfer" element={<Transfer />} />

        {/* AGENT */}
        <Route path="/agent/dashboard" element={<AgentDashboard />} />
        <Route path="/agent/add-client" element={<AddClient />} />
        <Route path="/agent/create-account" element={<CreateAccount />} />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}
