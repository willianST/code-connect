import styles from "./Profile.module.css";
import { PageContainer } from "../../components/PageContainer";
import { CardList } from "../../components/CardList";
import { ProfileHeader } from "../../components/ProfileHeader";
import { useAuth } from "../../hooks/userAuth";
import { usePosts } from "../../hooks/usePosts";
import { useNavigate } from "react-router";

export const ProfilePage = () => {
  const { user } = useAuth();
  const { posts, deletePost } = usePosts(user.id);

  const navigate = useNavigate();

  const handleDeletePost = async (postId) => {
    const confirmed = window.confirm(
      "Tem certeza que deseja apagar este post?",
    );
    if (!confirmed) return;

    await deletePost(postId);
  };

  const handleEditPost = (post) => {
    navigate(`/publish/${post.id}`, { state: { post } });
  };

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

      <CardList
        posts={posts}
        onDelete={handleDeletePost}
        onEdit={handleEditPost}
      />
    </PageContainer>
  );
};
