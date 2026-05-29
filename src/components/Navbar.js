export default function Navbar({ page, onNavigate, user, isLoggedIn, onLogout }) {
  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", height: 52,
      background: "#fff", borderBottom: "1px solid #e5e7eb",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    }}>
      {/* Left */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontWeight: 700, fontSize: 16, marginRight: 16, color: "#111827" }}>
          📊 Import System
        </span>
        <button onClick={() => onNavigate("public")} style={navBtn(page === "public")}>
          🌐 Catalogue
        </button>
        {isLoggedIn && (
          <button onClick={() => onNavigate("admin")} style={navBtn(page === "admin")}>
            ⚙️ Administration
          </button>
        )}
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {isLoggedIn ? (
          <>
            <span style={{ fontSize: 13, color: "#6b7280" }}>👤 {user}</span>
            <button onClick={onLogout} style={outlineBtn}>Déconnexion</button>
          </>
        ) : (
          <>
            <button onClick={() => onNavigate("login")}    style={outlineBtn}>Connexion</button>
            <button onClick={() => onNavigate("register")} style={primaryBtn}>S'inscrire</button>
          </>
        )}
      </div>
    </nav>
  );
}

const navBtn = (active) => ({
  padding: "6px 16px", border: "none", borderRadius: 8,
  cursor: "pointer", fontSize: 14,
  background: active ? "#f3f4f6" : "transparent",
  fontWeight: active ? 600 : 400, color: "#374151",
});

const outlineBtn = {
  padding: "6px 14px", borderRadius: 8, border: "1px solid #e5e7eb",
  cursor: "pointer", fontSize: 13, background: "none", color: "#374151",
};

const primaryBtn = {
  padding: "6px 14px", borderRadius: 8, border: "none",
  cursor: "pointer", fontSize: 13, background: "#3b82f6", color: "#fff",
  fontWeight: 500,
};
