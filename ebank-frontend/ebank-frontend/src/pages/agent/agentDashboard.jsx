import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAgentDashboard } from "../../api/dashboard";

export default function AgentDashboard() {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAgentDashboard()
      .then(res => setStats(res.data))
      .catch(() => alert("Erreur chargement dashboard agent"));
  }, []);

  if (!stats) return <p style={{ padding: 30 }}>Chargement...</p>;

  return (
    <div style={styles.page}>
      
      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Espace Agent</h2>
          <p style={{ margin: 0, fontSize: 14, opacity: 0.9 }}>
            Gestion des clients et des comptes
          </p>
        </div>

        <button
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
          style={styles.logout}
        >
          Déconnexion
        </button>
      </header>

      {/* CONTENT */}
      <div style={styles.content}>

        {/* STATS */}
        <div style={styles.statsGrid}>
          <StatCard label="Clients" value={stats.totalClients} icon="👥" />
          <StatCard label="Comptes" value={stats.totalAccounts} icon="🏦" />
          <StatCard label="Ouverts" value={stats.openAccounts} icon="✅" />
          <StatCard label="Bloqués" value={stats.blockedAccounts} icon="⛔" />
          <StatCard label="Clôturés" value={stats.closedAccounts} icon="❌" />
        </div>

        {/* ACTIONS */}
        <h3 style={{ marginBottom: 20 }}>Actions rapides</h3>

        <div style={styles.actionsGrid}>
          <ActionCard
            title="Ajouter un client"
            desc="Créer un nouveau client bancaire"
            icon="➕"
            onClick={() => navigate("/agent/add-client")}
          />

          <ActionCard
            title="Créer un compte"
            desc="Ouvrir un compte pour un client"
            icon="🏦"
            onClick={() => navigate("/agent/create-account")}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

function StatCard({ label, value, icon }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statIcon}>{icon}</div>
      <div>
        <p style={styles.statLabel}>{label}</p>
        <h3 style={{ margin: 0 }}>{value}</h3>
      </div>
    </div>
  );
}

function ActionCard({ title, desc, icon, onClick }) {
  return (
    <div style={styles.actionCard} onClick={onClick}>
      <div style={styles.actionIcon}>{icon}</div>
      <h4>{title}</h4>
      <p style={{ color: "#555", fontSize: 14 }}>{desc}</p>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f7fb",
  },

  header: {
    background: "linear-gradient(135deg, #203a43, #2c5364)",
    color: "white",
    padding: "25px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logout: {
    backgroundColor: "#e74c3c",
    border: "none",
    color: "white",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  content: {
    padding: "40px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    marginBottom: "50px",
  },

  statCard: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  statIcon: {
    fontSize: "34px",
  },

  statLabel: {
    margin: 0,
    fontSize: "14px",
    color: "#777",
  },

  actionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px",
  },

  actionCard: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "transform 0.2s",
  },

  actionIcon: {
    fontSize: "36px",
    marginBottom: "10px",
  },
};
