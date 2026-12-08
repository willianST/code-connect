import styles from "./Details.module.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { usePosts } from "../../hooks/usePosts";
import { Typography } from "../../components/Typography";
import { Card } from "../../components/Card";
import { PageContainer } from "../../components/PageContainer";
import { LoadingState } from "../../components/LoadingState";
import Markdown from "react-markdown";

export const DetailsPage = () => {
  const { getPost } = usePosts();
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [loadedSlug, setLoadingSlug] = useState(null);

  const isLoading = Boolean(slug) && loadedSlug !== slug;

  useEffect(() => {
    if (!slug) return;

    let active = true;

    async function loadPost() {
      try {
        const data = await getPost(slug);

        if (active) {
          setPost(data);
          setLoadingSlug(slug);
        }
      } catch {
        if (active) {
          setPost(null);
          setLoadingSlug(slug);
        }
      }
    }
    loadPost();
    return () => {
      active = false;
    };
  }, [getPost, slug]);

  if (isLoading) return <LoadingState>Carregando post...</LoadingState>;
  if (!post) return <LoadingState>Post não encontrado.</LoadingState>;
  return (
    <PageContainer wrapperClassName={styles.wrapperDetails}>
      <Card post={post} isDetailsPage />
      <div className={styles.container}>
        <Typography variant="h3">Código:</Typography>
        <div className={styles.markdownCard}>
          <Markdown>{post.markdown}</Markdown>
        </div>

        <div className={styles.commentContainer}>
          <Typography variant="h3" className={styles.text}>
            Comentários
          </Typography>
          {post.comments?.length > 0 ? (
            <ul>
              {post.comments.map((comment) => (
                <li key={comment.id} className={styles.commentItem}>
                  <div className={styles.cardAuthor}>
                    <img
                      src={comment.author?.avatar}
                      alt={comment.author?.name || "Avatar do autor"}
                      className={styles.commentImg}
                    />
                    <Typography variant="h4" className={styles.text}>
                      {comment.author?.name}
                    </Typography>
                  </div>
                  <Typography variant="h5" className={styles.text}>
                    {comment.text}
                  </Typography>
                </li>
              ))}
            </ul>
          ) : (
            <Typography variant="h5" className={styles.text}>
              Nenhum comentário ainda.
            </Typography>
          )}
        </div>
      </div>
    </PageContainer>
  );
};
