import styles from "./Hero.module.css";
import heroM from "../../assets/hero-mobile.png";
import heroT from "../../assets/hero-tablet.png";
import heroD from "../../assets/hero-desktop.png";

const Hero = () => {
  return (
    <picture style={{ display: "block" }}>
      <source media="(min-width: 1024px)" srcSet={heroD} />
      <source media="(min-width: 648px)" srcSet={heroT} />
      <img
        src={heroM}
        alt="Ilustração de um cérebro tecnológico e futurista"
        className={styles.hero}
      />
    </picture>
  );
};

export default Hero;
