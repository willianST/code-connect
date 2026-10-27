import styles from "./Sidebar.module.css";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Button from "../Button";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.topContainer}>
        <Logo />
        <Button variant="outlineGreen">Publicar</Button>
      </div>
      <NavLinks />
    </aside>
  );
};

export default Sidebar;
