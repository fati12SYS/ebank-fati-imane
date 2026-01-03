import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 🔐 supprimer auth
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    // 🔁 retour login
    navigate("/");
  };

  return (
    <div
      style={{
        padding: 15,
        background: "#1e3a8a",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {/* 🏦 NOM DE LA BANQUE */}
      <h3 style={{ margin: 0 }}>Fati & Imane Bank</h3>

      {/* 🔗 MENU */}
      <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
        <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
        <Link to="/transfer" style={{ color: "white" }}>Virement</Link>

        {/* on garde changer mdp mais optionnel */}
        <Link to="/change-password" style={{ color: "white" }}>
          Mot de passe
        </Link>

        <button
          onClick={handleLogout}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "6px 12px",
            cursor: "pointer"
          }}
        >
          Déconnexion
        </button>
      </div>
    </div>
  );
}
