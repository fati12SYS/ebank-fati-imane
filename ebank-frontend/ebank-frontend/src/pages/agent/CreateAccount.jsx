import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createAccount } from "../../api/accounts";

export default function CreateAccount() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    rib: "",
    balance: "",
    clientId: "",
    type: "SAVING",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createAccount({
        rib: form.rib,
        initialBalance: Number(form.balance),
        clientId: Number(form.clientId),
        type: form.type,
      });

      alert("✅ Compte créé avec succès");
      navigate("/agent/dashboard");
    } catch {
      alert("❌ Erreur lors de la création du compte");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: 5 }}>Créer un compte</h2>
        <p style={{ color: "#666", marginBottom: 25 }}>
          Ouvrir un compte bancaire pour un client
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>

          <Input
            label="RIB"
            name="rib"
            value={form.rib}
            onChange={handleChange}
          />

          <Input
            label="Solde initial (MAD)"
            name="balance"
            type="number"
            value={form.balance}
            onChange={handleChange}
          />

          <Input
            label="ID Client"
            name="clientId"
            type="number"
            value={form.clientId}
            onChange={handleChange}
          />

          <div style={styles.field}>
            <label>Type de compte</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="SAVING">Compte épargne</option>
              <option value="CURRENT">Compte courant</option>
            </select>
          </div>

          <button style={styles.button}>Créer le compte</button>
        </form>
      </div>
    </div>
  );
}

/* ---------- Reusable Input ---------- */
function Input({ label, ...props }) {
  return (
    <div style={styles.field}>
      <label>{label}</label>
      <input {...props} required />
    </div>
  );
}

/* ---------- STYLES ---------- */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "white",
    padding: "40px",
    width: "500px",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },

  button: {
    marginTop: "10px",
    padding: "14px",
    backgroundColor: "#2c5364",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },
};
