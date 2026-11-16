import styles from "./Sidebar.module.css";
import { IconAccount } from "../Icons/IconAccount";
import { IconFeed } from "../Icons/IconFeed";
import { IconInfo } from "../Icons/IconInfo";
import { IconLogin } from "../Icons/IconLogin";
import { NavLink as RouterNavLink, useNavigate } from "react-router";
import { useAuth } from "../../hooks/userAuth";

const NavLinks = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (user) {
      e.preventDefault();
      logout();
      navigate("/auth/login");
    }
  };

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
          <RouterNavLink
            to="/auth/login"
            className={styles.navItem}
            onClick={handleClick}
          >
            <IconLogin />
            <span>{user ? "Sair" : "Login"}</span>
          </RouterNavLink>
        </li>
      </ul>
    </nav>
  );
};

export default NavLinks;
