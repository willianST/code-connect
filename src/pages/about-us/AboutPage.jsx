import styles from "./About.module.css";
import aboutHeroM from "../../assets/hero-mobile.png";
import aboutHeroT from "../../assets/hero-tablet.png";
import aboutHeroD from "../../assets/hero-desktop.png";
import programmer from "../../assets/programmer.png";
import footerLogo from "../../assets/footer-logo.png";
import { Hero } from "../../components/Hero";
import { Typography } from "../../components/Typography";
import { PageContainer } from "../../components/PageContainer";

export const AboutPage = () => {
  return (
    <PageContainer wrapperClassName={styles.wrapperAbout}>
      <Hero
        heroM={aboutHeroM}
        heroT={aboutHeroT}
        heroD={aboutHeroD}
        className={styles.heroAbout}
      />
      <div className={styles.textContainer}>
        <section>
          <Typography variant="h1">Bem-Vindo ao CodeConnect!</Typography>
          <Typography variant="h2">
            Onde a comunidade e o código se unem!
          </Typography>
          <Typography>
            No coração da revolução digital está a colaboração. CodeConnect
            nasceu da visão de criar um espaço onde desenvolvedores,
            programadores e entusiastas da tecnologia podem se conectar,
            aprender e colaborar de maneira inigualável. Somos uma comunidade
            global apaixonada por código e estamos comprometidos em oferecer um
            ambiente inclusivo e inspirador para todos os níveis de habilidade.
          </Typography>
        </section>

        <section className={styles.textWithImage}>
          <div>
            <Typography variant="h3" className={styles.alignMissionTitle}>
              Nossa Missão
            </Typography>
            <Typography>
              Na CodeConnect, acreditamos que a colaboração é a essência da
              inovação. Nossa missão é fornecer uma plataforma onde os mentes
              criativas podem se unir, compartilhar conhecimento, e desenvolver
              projetos extraordinários. Quer você seja um novato ansioso para
              aprender ou um veterano experiente, você encontrará aqui um lar
              para suas aspirações tecnológicas.
            </Typography>
          </div>
          <img
            src={programmer}
            alt="Programador mexendo em um computador com dois monitores"
            className={styles.textImage}
          />
        </section>

        <section>
          <Typography variant="h3">Junte-se a Nós!</Typography>
          <Typography>
            Estamos animados para ter você conosco nesta jornada empolgante.
            Junte-se à nossa comunidade vibrante e descubra o poder da
            colaboração no mundo do código.
          </Typography>
        </section>

        <footer className={styles.footer}>
          <img
            src={footerLogo}
            alt="Simbolo do Code Connect"
            className={styles.footerLogo}
          />
          <Typography variant="h3" className={styles.footerText}>
            Juntos, vamos transformar ideias em inovações e moldar o futuro
            digital.
          </Typography>
        </footer>
      </div>
    </PageContainer>
  );
};
