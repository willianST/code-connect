import styles from "./Sidebar.module.css";
import logo from "../../assets/logo.png";
import { NavLink } from "react-router";

export const Logo = () => {
  return (
    <NavLink to="/" aria-label="Ir ao Feed">
      <img src={logo} alt="Logo Code Connect" className={styles.logo} />
    </NavLink>
  );
};
