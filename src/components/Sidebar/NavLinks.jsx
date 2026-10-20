import styles from "./Sidebar.module.css";
import { IconAccount } from "../Icons/IconAccount";
import { IconFeed } from "../Icons/IconFeed";
import { IconInfo } from "../Icons/IconInfo";
import { IconLogin } from "../Icons/IconLogin";

const NavLinks = () => {
  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        <li>
          <a href="#" className={styles.navItem}>
            <IconFeed />
            <span>Feed</span>
          </a>
        </li>
        <li>
          <a href="#" className={styles.navItem}>
            <IconAccount />
            <span>Perfil</span>
          </a>
        </li>
        <li>
          <a href="#" className={styles.navItem}>
            <IconInfo />
            <span>Sobre nós</span>
          </a>
        </li>
        <li>
          <a href="#" className={styles.navItem}>
            <IconLogin />
            <span>Sair</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default NavLinks;
