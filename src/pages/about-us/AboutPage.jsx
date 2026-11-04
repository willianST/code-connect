import styled from "./About.module.css";
import aboutHeroM from "../../assets/hero-mobile.png";
import aboutHeroT from "../../assets/hero-tablet.png";
import aboutHeroD from "../../assets/hero-desktop.png";
import programmer from "../../assets/programmer.png";
import footerLogo from "../../assets/footer-logo.png";
import Sidebar from "../../components/Sidebar";
import Hero from "../../components/Hero";
import Typography from "../../components/Typography";

function AboutPage() {
  return (
    <div className={styled.container}>
      <Sidebar />
      <main className={styled.wrapper}>
        <Hero heroM={aboutHeroM} heroT={aboutHeroT} heroD={aboutHeroD} />
        <section className={styled.textContainer}>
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

          <div className={styled.textWithImage}>
            <div>
              <Typography variant="h3" className={styled.alignMissionTitle}>
                Nossa Missão
              </Typography>
              <Typography>
                Na CodeConnect, acreditamos que a colaboração é a essência da
                inovação. Nossa missão é fornecer uma plataforma onde os mentes
                criativas podem se unir, compartilhar conhecimento, e
                desenvolver projetos extraordinários. Quer você seja um novato
                ansioso para aprender ou um veterano experiente, você encontrará
                aqui um lar para suas aspirações tecnológicas.
              </Typography>
            </div>
            <img
              src={programmer}
              alt="Programador mexendo em um computador com dois monitores"
              className={styled.textImage}
            />
          </div>

          <Typography variant="h3">Junte-se a Nós!</Typography>
          <Typography>
            Estamos animados para ter você conosco nesta jornada empolgante.
            Junte-se à nossa comunidade vibrante e descubra o poder da
            colaboração no mundo do código.
          </Typography>

          <footer className={styled.footer}>
            <img
              src={footerLogo}
              alt="Simbolo do Code Connect"
              className={styled.footerLogo}
            />
            <Typography variant="h3" className={styled.footerText}>
              Juntos, vamos transformar ideias em inovações e moldar o futuro
              digital.
            </Typography>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default AboutPage;
