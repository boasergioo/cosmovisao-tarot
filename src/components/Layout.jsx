import {
  BookOpen,
  Coins,
  LayoutDashboard,
  LogOut,
  MoonStar,
  PlusCircle,
  Shield,
  Sparkles,
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { Disclaimer } from "./Disclaimer";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/nova-tiragem", label: "Nova Tiragem", icon: Sparkles },
  { to: "/historico", label: "Historico", icon: BookOpen },
  { to: "/jornada", label: "Minha Jornada", icon: MoonStar },
  { to: "/creditos", label: "Creditos", icon: Coins },
];

export function Layout() {
  const { isAdmin, profile, credits } = useAuth();
  const navigate = useNavigate();

  async function signOut() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <div className="app-frame">
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">CT</span>
          <span>
            <strong>Cosmovisão Tarot</strong>
            <small>Leituras simbolicas com IA</small>
          </span>
        </NavLink>

        <nav className="nav-list" aria-label="Paginas principais">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "active" : "")}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>
              <Shield size={18} />
              <span>Admin</span>
            </NavLink>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="mini-balance">
            <span>Creditos</span>
            <strong>{credits}</strong>
          </div>
          <button className="ghost-button" type="button" onClick={signOut}>
            <LogOut size={17} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div>
            <span>Bem-vindo</span>
            <strong>{profile?.name || "viajante simbolico"}</strong>
          </div>
          <NavLink className="primary-link" to="/nova-tiragem">
            <PlusCircle size={18} />
            Fazer nova tiragem
          </NavLink>
        </header>

        <Outlet />

        <footer className="footer">
          <Disclaimer compact />
        </footer>
      </div>
    </div>
  );
}
