import styles from "./Profile.module.css";
import { IconCode } from "../../components/Icons/IconCode";
import { IconShare } from "../../components/Icons/IconShare";
import { IconComment } from "../../components/Icons/IconComment";
import userImg from "../../assets/userImg.png";
import card1 from "../../assets/cardImg1.png";
import Sidebar from "../../components/Sidebar";
import Typography from "../../components/Typography";
import BtnPublish from "../../components/Sidebar/BtnPublish";

function ProfilePage() {
  return (
    <div className={styles.container}>
      <Sidebar />
      <main className={styles.wrapper}>
        <img src={userImg} alt="Imagem de usuário" className={styles.userImg} />

        <section className={styles.userAccount}>
          <div className={styles.follow}>
            <Typography variant="h3" className={styles.followText}>
              @julio
            </Typography>
            <BtnPublish />
          </div>
          <div className={styles.userBibliography}>
            <Typography variant="h2" className={styles.userName}>
              Júlio Oliveira
            </Typography>
            <Typography className={styles.userText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Typography>
            <div className={styles.projects}>
              <Typography>3 Projetos</Typography>
              <Typography>25 Conexões</Typography>
            </div>
          </div>
          <hr />
        </section>

        <section>
          <nav className={styles.tabs}>
            <button className={`${styles.tab} ${styles.active}`}>
              Meus projetos
            </button>
            <button className={styles.tab}>Aprovados</button>
            <button className={styles.tab}>Compartilhados</button>
          </nav>
        </section>

        <section className={styles.cardContainer}>
          <header className={styles.cardImg}>
            <img src={card1} alt="Imagem do projeto" />
          </header>

          <main className={styles.cardContent}>
            <Typography variant="h3">Titulo do post em duas linhas</Typography>
            <Typography>
              At vero eos et accusamus et iusto odio dignissimos ducimus qui
              blanditiis praesentium voluptatum deleniti atque corrupti quos
              dolores et quas molestias excepturi sint.
            </Typography>

            <footer className={styles.cardFooter}>
              <div className={styles.cardActions}>
                <button className={styles.actionBtn}>
                  <IconCode />
                  <span>12</span>
                </button>
                <button className={styles.actionBtn}>
                  <IconShare />
                  <span>12</span>
                </button>
                <button className={styles.actionBtn}>
                  <IconComment />
                  <span>12</span>
                </button>
              </div>

              <div className={styles.cardAuthor}>
                <img src={userImg} alt="" className={styles.authorImg} />
                <Typography>@julio</Typography>
              </div>
            </footer>
          </main>
        </section>
      </main>
    </div>
  );
}

export default ProfilePage;
