import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClient } from "../../api/client";

export default function AddClient() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    identityNumber: "",
    birthDate: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createClient(form);
      alert("✅ Client ajouté avec succès");
      navigate("/agent/dashboard");
    } catch {
      alert("❌ Erreur lors de l’ajout du client");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: 5 }}>Ajouter un client</h2>
        <p style={{ color: "#666", marginBottom: 25 }}>
          Créer un nouveau client bancaire
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>

          <div style={styles.row}>
            <Input
              label="Nom"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
            <Input
              label="Prénom"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
          </div>

          <Input
            label="Numéro d'identité"
            name="identityNumber"
            value={form.identityNumber}
            onChange={handleChange}
          />

          <Input
            label="Date de naissance"
            type="date"
            name="birthDate"
            value={form.birthDate}
            onChange={handleChange}
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <div style={styles.field}>
            <label>Adresse</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <button style={styles.button}>Créer le client</button>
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
    width: "520px",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  row: {
    display: "flex",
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
