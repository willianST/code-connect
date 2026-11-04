import styles from "./Hero.module.css";

const Hero = ({ heroM, heroT, heroD, altText, className }) => {
  const defaultClassName = styles.hero;
  const combinedClass = `${defaultClassName} ${className}`.trim();

  return (
    <picture style={{ display: "block" }}>
      <source media="(min-width: 1024px)" srcSet={heroD} />
      <source media="(min-width: 648px)" srcSet={heroT} />
      <img
        src={heroM}
        alt={altText || "Ilustração de destaque da página"}
        className={combinedClass}
      />
    </picture>
  );
};

export default Hero;
