import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyAccounts } from "../api/accounts";
import { getDashboard } from "../api/dashboard";
import { getConnectedClient } from "../api/client";
import LogoutButton from "../components/LogoutButton";

export default function Dashboard() {
  const navigate = useNavigate();

  const [client, setClient] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔐 Sécurité
  useEffect(() => {
    if (!localStorage.getItem("token")) navigate("/login");
  }, []);

  // 🔄 Charger client + comptes
  useEffect(() => {
    Promise.all([getConnectedClient(), getMyAccounts()])
      .then(([clientRes, accountsRes]) => {
        setClient(clientRes.data);
        setAccounts(accountsRes.data || []);
        if (accountsRes.data?.length > 0) {
          setSelectedAccount(accountsRes.data[0]);
        }
      })
      .catch(() => setError("Erreur chargement des données"))
      .finally(() => setLoading(false));
  }, []);

  // 📊 Charger dashboard
  useEffect(() => {
    if (!selectedAccount) return;

    setLoading(true);
    getDashboard(selectedAccount.rib)
      .then(res => setDashboard(res.data))
      .catch(() => setError("Erreur chargement dashboard"))
      .finally(() => setLoading(false));
  }, [selectedAccount]);

  if (loading) return <p style={{ padding: 30 }}>Chargement...</p>;
  if (error) return <p style={{ color: "red", padding: 30 }}>{error}</p>;
  if (!client || !dashboard) return null;

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Espace Client</h2>
          <p style={{ margin: 0, fontSize: 14 }}>
            Bienvenue, {client.firstName} {client.lastName}
          </p>
        </div>
        <LogoutButton />
      </header>

      {/* CONTENU */}
      <div style={styles.content}>

        {/* COMPTES */}
        <section style={styles.section}>
          <h3>Mes comptes</h3>

          <div style={styles.cards}>
            {accounts.map(acc => (
              <div
                key={acc.rib}
                onClick={() => setSelectedAccount(acc)}
                style={{
                  ...styles.accountCard,
                  border:
                    selectedAccount?.rib === acc.rib
                      ? "2px solid #2c5364"
                      : "1px solid #ddd",
                }}
              >
                <p><b>RIB</b></p>
                <p>{acc.rib}</p>
                <p><b>Solde</b></p>
                <p>{acc.balance} MAD</p>
                <span style={styles.status}>{acc.status}</span>
              </div>
            ))}
          </div>
        </section>

        {/* DETAILS */}
        <section style={styles.section}>
          <h3>Détails du compte</h3>

          <div style={styles.detailsCard}>
            <p><b>RIB :</b> {dashboard.rib}</p>
            <p><b>Solde :</b> {dashboard.balance} MAD</p>

            <button
              style={styles.primaryBtn}
              onClick={() =>
                navigate("/transfer", {
                  state: { sourceRib: dashboard.rib },
                })
              }
            >
              Effectuer un virement
            </button>
          </div>
        </section>

        {/* OPERATIONS */}
        <section style={styles.section}>
          <h3>Dernières opérations</h3>

          {dashboard.operations?.length === 0 ? (
            <p>Aucune opération</p>
          ) : (
            <div style={styles.operationsList}>
              {dashboard.operations.slice(0, 10).map((op, index) => (
                <div key={index} style={styles.operationCard}>

                  <div style={styles.opRow}>
                    <span style={styles.opLabel}>Date</span>
                    <span>{new Date(op.date).toLocaleString()}</span>
                  </div>

                  <div style={styles.opRow}>
                    <span style={styles.opLabel}>Type</span>
                    <span
                      style={{
                        color: op.type === "CREDIT" ? "#2ecc71" : "#e74c3c",
                        fontWeight: "bold",
                      }}
                    >
                      {op.type}
                    </span>
                  </div>

                  <div style={styles.opRow}>
                    <span style={styles.opLabel}>Montant</span>
                    <span style={{ fontWeight: "bold" }}>
                      {op.amount} MAD
                    </span>
                  </div>

                  <div style={styles.opDesc}>
                    {op.label}
                  </div>

                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f7fb",
  },
  header: {
    background: "linear-gradient(135deg, #203a43, #2c5364)",
    color: "white",
    padding: "20px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  content: {
    padding: "30px",
  },
  section: {
    marginBottom: "40px",
  },
  cards: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  accountCard: {
    backgroundColor: "white",
    padding: "20px",
    width: "260px",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
  },
  status: {
    display: "inline-block",
    marginTop: 10,
    fontSize: 12,
    color: "#2c5364",
    fontWeight: "bold",
  },
  detailsCard: {
    backgroundColor: "white",
    padding: "25px",
    width: "380px",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
  },
  primaryBtn: {
    marginTop: 15,
    padding: "12px",
    width: "100%",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2c5364",
    color: "white",
    cursor: "pointer",
  },

  /* OPERATIONS LIST */
  operationsList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%",
  },
  operationCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    width: "100%",
  },
  opRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  opLabel: {
    fontSize: "13px",
    color: "#777",
  },
  opDesc: {
    marginTop: "10px",
    fontSize: "14px",
    color: "#333",
  },
};
