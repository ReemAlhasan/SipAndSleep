import { Link, NavLink } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import AboutUsModal from "./AboutUs";
import logo from "./assets/logo.svg";
import "./Navbar.css";

function Navbar() {
  // After signing out, App.tsx shows the login page again
  function handleLogOut() {
    signOut(auth);
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        {/* alt is empty because the name is written next to the logo */}
        <img className="navbar-logo-img" src={logo} alt="" />
        Sip &amp; Sleep
      </Link>

      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/today">Today's Summary</NavLink>
        </li>
        <li>
          <NavLink to="/history">History</NavLink>
        </li>
        <li>
          <AboutUsModal />
        </li>
        <li>
          <button
            type="button"
            className="navbar-logout"
            onClick={handleLogOut}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="M16 17l5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
            Log out
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
