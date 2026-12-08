import { CardList } from "../../components/CardList";
import { LoadingState } from "../../components/LoadingState";
import { PageContainer } from "../../components/PageContainer";
import { usePosts } from "../../hooks/usePosts";

export const FeedPage = () => {
  const { posts, loading } = usePosts();

  if (loading) return <LoadingState>Carregando posts...</LoadingState>;
  return (
    <PageContainer>
      <CardList posts={posts} />
    </PageContainer>
  );
};
