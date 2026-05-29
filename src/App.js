import { useState } from "react";
import Navbar       from "./components/Navbar";
import PublicPage   from "./pages/PublicPage";
import AdminPage    from "./pages/AdminPage";
import LoginPage    from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  const [page,  setPage]  = useState("public");
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user,  setUser]  = useState(localStorage.getItem("user")  || null);

  const handleLogin = (data) => {
    const t = data.token || data.access_token;
    const u = data.username || data.nom || data.email || "admin";
    localStorage.setItem("token", t);
    localStorage.setItem("user",  u);
    setToken(t);
    setUser(u);
    setPage("admin");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setPage("public");
  };

  const renderPage = () => {
    switch (page) {
      case "public":
        return <PublicPage />;
      case "login":
        return <LoginPage onLogin={handleLogin} onGoRegister={() => setPage("register")} />;
      case "register":
        return <RegisterPage onRegistered={() => setPage("login")} onGoLogin={() => setPage("login")} />;
      case "admin":
        return token
          ? <AdminPage token={token} />
          : <LoginPage onLogin={handleLogin} onGoRegister={() => setPage("register")} />;
      default:
        return <PublicPage />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb" }}>
      <Navbar
        page={page}
        onNavigate={setPage}
        user={user}
        isLoggedIn={!!token}
        onLogout={handleLogout}
      />
      {renderPage()}
    </div>
  );
}
