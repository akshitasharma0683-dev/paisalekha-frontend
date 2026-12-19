
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../css/navbar.css";
import logo from "../assets/paisalekha-mark.svg";
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            {menuOpen && (
                <div className="sidebar-overlay" onClick={closeMenu}></div>
            )}

            <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
                <div className="sidebar-brand">
                    <img
                        src={logo}
                        alt="PaisaLekha"
                        className="sidebar-logo"
                    />
                    <div>
                        <h2>PaisaLekha</h2>
                        <span>PERSONAL FINANCE</span>
                    </div>
                </div>

               

                <div className="sidebar-section-label">
                    MENU
                </div>

                <nav className="sidebar-nav">
                    <NavLink
                        to="/dashboard"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            isActive ? "sidebar-link active" : "sidebar-link"
                        }
                    >
                        <span className="nav-icon">▦</span>
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/income"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            isActive ? "sidebar-link active" : "sidebar-link"
                        }
                    >
                        <span className="nav-icon">↗</span>
                        Income
                    </NavLink>

                    <NavLink
                        to="/expenses"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                            isActive ? "sidebar-link active" : "sidebar-link"
                        }
                    >
                        <span className="nav-icon">↙</span>
                        Expenses
                    </NavLink>
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className="sidebar-logout"
                        onClick={handleLogout}
                    >
                        <span className="nav-icon">⇥</span>
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Navbar;
