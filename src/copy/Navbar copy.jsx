import { Link, NavLink, Outlet } from "react-router";

const Navbar = () => {
  return (
    <div>
      <div style={styles.navbar}>
        <div>
          <Link to="/" style={styles.logo}>
            Logo
          </Link>
        </div>

        <ul style={styles.menu}>
          <li>
            <NavLink
              to="/"
              style={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              style={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <Link to="/profile" style={styles.link}>
              Profile
            </Link>
          </li>

          <li>
            <NavLink
              to="/users"
              style={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              Users
            </NavLink>
          </li>
        </ul>
      </div>

      <Outlet />
    </div>
  );
};

export default Navbar;

const styles = {
  navbar: {
    backgroundColor: "lightBlue",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 30px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
  },

  logo: {
    textDecoration: "none",
    fontSize: "22px",
    fontWeight: "bold",
    color: "black",
    letterSpacing: "1px",
  },

  menu: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
  },

  link: {
    textDecoration: "none",
    color: "black",
    fontSize: "16px",
    padding: "8px 14px",
    borderRadius: "8px",
    transition: "0.3s",
  },

  activeLink: {
    textDecoration: "none",
    color: "#0E2C87",
    fontSize: "16px",
    padding: "8px 14px",
    borderRadius: "8px",
    backgroundColor: "white",
    fontWeight: "600",
  },
};
