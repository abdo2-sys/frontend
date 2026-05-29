import { useState } from "react";
import { register } from "../server/authApi";

export default function RegisterPage({ onRegistered, onGoLogin }) {
  const [nom,      setNom]      = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(false);

  const handleSubmit = async () => {
    if (!nom.trim() || !email.trim() || !password.trim()) return;
    setLoading(true);
    setError(null);
    try {
      await register(nom.trim(), email.trim(), password);
      setSuccess(true);
      setTimeout(() => onRegistered(), 1500);
    } catch {
      setError("Erreur lors de l'inscription. Cet email existe peut-être déjà.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={titleStyle}>Créer un compte</h2>

        <label style={labelStyle}>Nom</label>
        <input
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Votre nom"
          style={inputStyle}
        />

        <label style={{ ...labelStyle, marginTop: 14 }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@exemple.com"
          style={inputStyle}
        />

        <label style={{ ...labelStyle, marginTop: 14 }}>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="••••••••"
          style={inputStyle}
        />

        {error   && <p style={{ color: "red",   fontSize: 13, marginTop: 10 }}>{error}</p>}
        {success && <p style={{ color: "green", fontSize: 13, marginTop: 10 }}>✅ Compte créé ! Redirection…</p>}

        <button
          onClick={handleSubmit}
          disabled={loading || success}
          style={{ ...primaryBtn, marginTop: 20, width: "100%" }}
        >
          {loading ? "Inscription…" : "S'inscrire"}
        </button>

        <p style={{ fontSize: 13, color: "#6b7280", textAlign: "center", marginTop: 16 }}>
          Déjà un compte ?{" "}
          <span onClick={onGoLogin} style={linkStyle}>Se connecter</span>
        </p>
      </div>
    </div>
  );
}

const containerStyle = {
  display: "flex", justifyContent: "center", alignItems: "center",
  minHeight: "calc(100vh - 52px)", background: "#f9fafb",
};
const boxStyle    = {
  background: "#fff", border: "1px solid #e5e7eb",
  borderRadius: 14, padding: 36, width: 360,
};
const titleStyle  = { fontSize: 20, fontWeight: 600, marginBottom: 20, color: "#111827" };
const labelStyle  = { fontSize: 13, color: "#374151", marginBottom: 6, display: "block" };
const inputStyle  = {
  width: "100%", padding: "9px 12px", borderRadius: 8,
  border: "1px solid #d1d5db", fontSize: 14, boxSizing: "border-box", outline: "none",
};
const primaryBtn  = {
  padding: "9px 20px", borderRadius: 8, border: "none",
  background: "#3b82f6", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 500,
};
const linkStyle   = { color: "#3b82f6", cursor: "pointer", textDecoration: "underline" };
