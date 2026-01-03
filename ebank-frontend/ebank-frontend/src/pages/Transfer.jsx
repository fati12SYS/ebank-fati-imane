import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { makeTransfer } from "../api/transfer";

export default function Transfer() {
  const location = useLocation();
  const navigate = useNavigate();

  const sourceRib = location.state?.sourceRib;

  const [targetRib, setTargetRib] = useState("");
  const [amount, setAmount] = useState("");
  const [label, setLabel] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await makeTransfer({
  sourceRib: sourceRib,
  destRib: targetRib,
  amount: Number(amount),
  motif: label,
});

      alert("✅ Virement effectué avec succès");
      navigate("/dashboard");
    } catch {
      alert("❌ Erreur lors du virement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Virement bancaire</h2>
        <p style={styles.subtitle}>
          Transférez de l’argent en toute sécurité
        </p>

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label>Compte source</label>
            <input value={sourceRib} disabled />
          </div>

          <div style={styles.field}>
            <label>RIB bénéficiaire</label>
            <input
              value={targetRib}
              onChange={(e) => setTargetRib(e.target.value)}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Montant (MAD)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div style={styles.field}>
            <label>Description</label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </div>

          <button style={styles.button} disabled={loading}>
            {loading ? "Traitement..." : "Effectuer le virement"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "white",
    padding: "35px",
    width: "420px",
    borderRadius: "16px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  },
  title: {
    marginBottom: "5px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "25px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  },
  button: {
    marginTop: "15px",
    padding: "12px",
    backgroundColor: "#2c5364",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
