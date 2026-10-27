import styles from "./Profile.module.css";
import Sidebar from "../../components/Sidebar";
import CardList from "../../components/CardList";
import ProfileHeader from "../../components/ProfileHeader";
import { USER_PROJECTS } from "../../data/userProjects";
import { USER_PROFILE } from "../../data/userProfile";

function ProfilePage() {
  return (
    <div className={styles.container}>
      <Sidebar />
      <main className={styles.wrapper}>
        <ProfileHeader user={USER_PROFILE} />
        <hr />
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
