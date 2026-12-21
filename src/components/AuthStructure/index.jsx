import styles from "./AuthStructure.module.css";
import logo from "../../assets/logo.png";
import github from "../../assets/github.png";
import gmail from "../../assets/gmail.png";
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
                {isSubmitting ? "Entrando..." : "Login"}
                <IconArrowFoward aria-hidden="true" />
              </Button>
            </FormSection>
          </form>

          <footer>
            <div className={styles.socialLogin}>
              <div className={styles.divider}>
                <Typography variant="h5">ou entre com outras contas</Typography>
              </div>
              <div className={styles.socialButtons}>
                <Button>
                  <img src={github} alt="" aria-hidden="true" />
                  <Typography variant="span">Github</Typography>
                </Button>
                <Button>
                  <img src={gmail} alt="" aria-hidden="true" />
                  <Typography variant="span">Gmail</Typography>
                </Button>
              </div>
            </div>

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
