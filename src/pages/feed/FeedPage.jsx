import { CardList } from "../../components/CardList";
import { EmptyState } from "../../components/EmptyState";
import { LoadingState } from "../../components/LoadingState";
import { PageContainer } from "../../components/PageContainer";
import { usePosts } from "../../hooks/usePosts";

export const FeedPage = () => {
  const { posts, loading } = usePosts();

  if (loading) return <LoadingState>Carregando posts...</LoadingState>;
  return (
    <PageContainer>
      {posts.length === 0 ? (
        <EmptyState
          message="Nenhum post encontrado."
          actionLabel="Publicar primeiro post"
          actionTo="/publish"
        />
      ) : (
        <CardList posts={posts} />
      )}
    </PageContainer>
  );
};
