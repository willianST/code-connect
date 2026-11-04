import styles from "./Sidebar.module.css";
import { IconAccount } from "../Icons/IconAccount";
import { IconFeed } from "../Icons/IconFeed";
import { IconInfo } from "../Icons/IconInfo";
import { IconLogin } from "../Icons/IconLogin";
import { NavLink as RouterNavLink } from "react-router";

const NavLinks = () => {
  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        <li>
          <RouterNavLink to="#" className={styles.navItem}>
            <IconFeed />
            <span>Feed</span>
          </RouterNavLink>
        </li>
        <li>
          <RouterNavLink to="/profile" className={styles.navItem}>
            <IconAccount />
            <span>Perfil</span>
          </RouterNavLink>
        </li>
        <li>
          <RouterNavLink to="/" className={styles.navItem}>
            <IconInfo />
            <span>Sobre nós</span>
          </RouterNavLink>
        </li>
        <li>
          <RouterNavLink to="/login" className={styles.navItem}>
            <IconLogin />
            <span>Login</span>
          </RouterNavLink>
        </li>
      </ul>
    </nav>
  );
};

export default NavLinks;
