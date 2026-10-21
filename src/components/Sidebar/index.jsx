import styles from "./Sidebar.module.css";
import BtnPublish from "./BtnPublish";
import Logo from "./Logo";
import NavLinks from "./NavLinks";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.topContainer}>
        <Logo />
        <BtnPublish />
      </div>
      <NavLinks />
    </aside>
  );
};

export default Sidebar;
