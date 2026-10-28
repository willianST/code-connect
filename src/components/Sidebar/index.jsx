import styles from "./Sidebar.module.css";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import Button from "../Button";
import { useNavigate } from "react-router";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.topContainer}>
        <Logo />
        <Button variant="outlineGreen" onClick={() => navigate("/publish")}>
          Publicar
        </Button>
      </div>
      <NavLinks />
    </aside>
  );
};

export default Sidebar;
