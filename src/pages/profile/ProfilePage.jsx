import styles from "./Profile.module.css";
import { PageContainer } from "../../components/PageContainer";
import { CardList } from "../../components/CardList";
import { ProfileHeader } from "../../components/ProfileHeader";
import { useAuth } from "../../hooks/userAuth";
import { usePosts } from "../../hooks/usePosts";
import { useNavigate } from "react-router";
import { useState } from "react";
import { LoadingState } from "../../components/LoadingState";

export const ProfilePage = () => {
  const { user } = useAuth();
  const { posts, deletePost, loading } = usePosts(user.id);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const navigate = useNavigate();

  const handleDeletePost = async (postId) => {
    if (loadingDelete) return;

    const confirmed = window.confirm(
      "Tem certeza que deseja apagar este post?",
    );
    if (!confirmed) return;

    setLoadingDelete(true);
    try {
      await deletePost(postId);
    } finally {
      setLoadingDelete(false);
    }
  };

  const handleEditPost = (post) => {
    navigate(`/publish/${post.id}`, { state: { post } });
  };

  if (loading) return <LoadingState>Carregando posts...</LoadingState>;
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
        loadingDelete={loadingDelete}
      />
    </PageContainer>
  );
};
