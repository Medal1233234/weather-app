
import { NavLink } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";

function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navbar">

            {/* Logo */}
            <NavLink to="/" className="navbar-logo">
                <span className="navbar-logo-icon">🌤️</span>

                <span className="navbar-brand">
                    Weather<span>Now</span>
                </span>
            </NavLink>


            {/* Navigation */}
            <div className="navbar-right">

                <ul className="navbar-links">

                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            <span>⌂</span>
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            <span>ⓘ</span>
                            About
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            <span>✉</span>
                            Contact
                        </NavLink>
                    </li>

                </ul>


                {/* Theme Toggle */}
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${
                        theme === "light" ? "dark" : "light"
                    } mode`}
                    title={`Switch to ${
                        theme === "light" ? "dark" : "light"
                    } mode`}
                >
                    <span className="theme-icon">
                        {theme === "light" ? "🌙" : "☀️"}
                    </span>

                    <span className="theme-text">
                        {theme === "light" ? "Dark" : "Light"}
                    </span>
                </button>

            </div>

        </nav>
    );
}

export default Navbar;
