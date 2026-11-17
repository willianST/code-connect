import CardList from "../../components/CardList";
import PageContainer from "../../components/PageContainer";
import { usePosts } from "../../hooks/usePosts";

function FeedPage() {
  const { posts } = usePosts();
  return (
    <PageContainer>
      <CardList projects={posts} />
    </PageContainer>
  );
}

export default FeedPage;
