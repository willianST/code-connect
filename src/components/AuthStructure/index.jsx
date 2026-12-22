import styles from "./AuthStructure.module.css";
import logo from "../../assets/logo.png";
import { Button } from "../Button";
import { FormSection } from "../FormSection";
import { Hero } from "../Hero";
import { IconAssignement } from "../Icons/IconAssignement";
import { Typography } from "../Typography";
import { NavLink as RouterNavLink } from "react-router";
import { IconArrowFoward } from "../Icons/IconArrowFoward";

export const AuthStructure = ({
  heroM,
  heroT,
  heroD,
  title,
  subTitle,
  onSubmit,
  isSubmitting,
  submitLabel,
  submittingLabel,
  children,
  legend,
  footerPromptText,
  footerLinkNav,
  footerLinkText,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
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

        <main>
          <div className={styles.header}>
            <Typography variant="h2">{title}</Typography>
            <Typography variant="h3">{subTitle}</Typography>
          </div>

          <form onSubmit={onSubmit} noValidate>
            <FormSection className={styles.fieldset} legend={legend}>
              {children}
              <Button
                variant="glowGreen"
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? submittingLabel : submitLabel}
                <IconArrowFoward aria-hidden="true" />
              </Button>
            </FormSection>
          </form>

          <footer>
            <div className={styles.registerPrompt}>
              <Typography variant="h5">{footerPromptText}</Typography>
              <RouterNavLink to={footerLinkNav}>
                <Typography variant="h4" className={styles.registerNav}>
                  {footerLinkText} <IconAssignement />
                </Typography>
              </RouterNavLink>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};
