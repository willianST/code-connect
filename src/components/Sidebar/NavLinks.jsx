import styles from "./Sidebar.module.css";
import { IconAccount } from "../Icons/IconAccount";
import { IconFeed } from "../Icons/IconFeed";
import { IconInfo } from "../Icons/IconInfo";
import { IconLogin } from "../Icons/IconLogin";
import { NavLink as RouterNavLink, useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";

export const NavLinks = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
  };

  return (
    <nav className={styles.navContainer} aria-label="Navegação principal">
      <ul className={styles.navList}>
        <li>
          <RouterNavLink to="/" className={styles.navItem}>
            <IconFeed aria-hidden="true" />
            <span>Feed</span>
          </RouterNavLink>
        </li>
        <li>
          <RouterNavLink to="/profile" className={styles.navItem}>
            <IconAccount aria-hidden="true" />
            <span>Perfil</span>
          </RouterNavLink>
        </li>
        <li>
          <RouterNavLink to="/about" className={styles.navItem}>
            <IconInfo aria-hidden="true" />
            <span>Sobre nós</span>
          </RouterNavLink>
        </li>
        <li>
          {user ? (
            <button
              type="button"
              className={styles.navItem}
              onClick={handleLogout}
            >
              <IconLogin aria-hidden="true" />
              <span>Sair</span>
            </button>
          ) : (
            <RouterNavLink to="/auth/login" className={styles.navItem}>
              <IconLogin aria-hidden="true" />
              <span>Login</span>
            </RouterNavLink>
          )}
        </li>
      </ul>
    </nav>
  );
};
