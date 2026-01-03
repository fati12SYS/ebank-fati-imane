import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import logo from "../assets/logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      localStorage.clear();
      const response = await login(email, password);
      const { token, role } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "CLIENT") navigate("/dashboard");
      else if (role === "AGENT_GUICHET") navigate("/agent/dashboard");
    } catch {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* LOGO */}
        <img src={logo} alt="Bank Logo" style={styles.logo} />

        <h2 style={styles.title}>Bienvenue</h2>
        <p style={styles.subtitle}>Connectez-vous à votre espace bancaire</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Se connecter
          </button>
        </form>

        <p style={styles.footer}>
          © 2025 Fati & Imane Bank
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
  minHeight: "100vh",
  width: "100vw",
  background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
},
 card: {
  backgroundColor: "white",
  padding: "40px",
  width: "380px",
  maxWidth: "90%",
  borderRadius: "16px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  textAlign: "center",
},
  logo: {
    width: "90px",
    marginBottom: "20px",
  },
  title: {
    margin: 0,
    fontSize: "26px",
    color: "#2c5364",
  },
  subtitle: {
    fontSize: "14px",
    color: "#777",
    marginBottom: "30px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2c5364",
    color: "white",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s",
  },
  footer: {
    marginTop: "25px",
    fontSize: "12px",
    color: "#999",
  },
};
