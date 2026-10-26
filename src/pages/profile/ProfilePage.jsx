import styles from "./Profile.module.css";
import userImg from "../../assets/userImg.png";
import Sidebar from "../../components/Sidebar";
import Typography from "../../components/Typography";
import BtnPublish from "../../components/Sidebar/BtnPublish";
import CardList from "../../components/CardList";
import { USER_PROJECTS } from "../../data/projects";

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

        <CardList projects={USER_PROJECTS} />
      </main>
    </div>
  );
}

export default ProfilePage;
