import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Overview" },
  { to: "/community", label: "Community" },
  { to: "/community/me", label: "My journey" },
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const displayName = user?.name || user?.fullName || "Learner";
  const userInitial = displayName.charAt(0).toUpperCase();
  const isActive = (path) => location.pathname === path || (path === "/community" && location.pathname.startsWith("/community/") && !location.pathname.startsWith("/community/me"));

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="learnlog-navbar sticky top-0 z-40 w-full">
      <div className="learnlog-navbar-inner">
        <Link to="/dashboard" className="learnlog-brand" aria-label="LearnLog overview" onClick={closeMenu}>
          <span className="learnlog-brand-mark" aria-hidden="true">L</span>
          <span>LearnLog</span>
        </Link>

        <nav className="learnlog-primary-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className={`learnlog-nav-link ${isActive(item.to) ? "is-active" : ""}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="learnlog-account-nav">
          <Link to="/profile" className={`learnlog-account-link ${location.pathname === "/profile" ? "is-active" : ""}`}>
            <span className="learnlog-avatar" aria-hidden="true">{userInitial}</span>
            <span className="learnlog-account-name">{displayName}</span>
          </Link>
          <button type="button" onClick={handleLogout} className="learnlog-logout">Log out</button>
        </div>

        <div className="learnlog-mobile-actions">
          <Link to="/profile" className="learnlog-avatar" aria-label="Open profile">{userInitial}</Link>
          <button type="button" className="learnlog-menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="learnlog-mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMenu} className={`learnlog-mobile-link ${isActive(item.to) ? "is-active" : ""}`}>
              {item.label}
            </Link>
          ))}
          <div className="learnlog-mobile-account">
            <span>Signed in as <strong>{displayName}</strong></span>
            <button type="button" onClick={handleLogout}>Log out</button>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
