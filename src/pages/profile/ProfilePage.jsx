import styles from "./Profile.module.css";
import { PageContainer } from "../../components/PageContainer";
import { CardList } from "../../components/CardList";
import { ProfileHeader } from "../../components/ProfileHeader";
import { useAuth } from "../../hooks/userAuth";
import { usePosts } from "../../hooks/usePosts";

export const ProfilePage = () => {
  const { user } = useAuth();
  const { posts } = usePosts(user.id);

  return (
    <PageContainer>
      <ProfileHeader user={user} />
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

      <CardList projects={posts} />
    </PageContainer>
  );
};
