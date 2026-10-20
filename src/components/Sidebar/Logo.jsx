import styles from "./Sidebar.module.css";
import logo from "../../assets/logo.png";

const Logo = () => {
  return <img src={logo} alt="Logo Code Connect" className={styles.logo} />;
};

export default Logo;
