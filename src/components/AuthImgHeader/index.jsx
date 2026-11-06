import styles from "./AuthImgHeader.module.css";
import logo from "../../assets/logo.png";
import Hero from "../Hero";

const AuthImgHeader = ({ heroM, heroT, heroD }) => {
  return (
    <>
      <div className={styles.heroContainer}>
        <Hero
          heroM={heroM}
          heroT={heroT}
          heroD={heroD}
          className={styles.heroLogin}
        />
        <img
          src={logo}
          alt="Logo Code Connect"
          className={styles.logoOverlay}
        />
      </div>
    </>
  );
};

export default AuthImgHeader;
