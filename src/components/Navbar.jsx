
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 30px",
            background: "#111827",
            color: "white"
        }}>
            <h2 style={{ margin: 0 }}>PaisaLekha</h2>

            <div style={{ display: "flex", gap: "25px" }}>
                <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
                <Link to="/income" style={linkStyle}>Income</Link>
                <Link to="/expenses" style={linkStyle}>Expenses</Link>
            </div>

            <button
                onClick={handleLogout}
                style={{
                    padding: "8px 16px",
                    cursor: "pointer"
                }}
            >
                Logout
            </button>
        </nav>
    );
}

const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "500"
};

export default Navbar;
