import styles from "./Details.module.css";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { usePosts } from "../../hooks/usePosts";
import { Typography } from "../../components/Typography";
import { Card } from "../../components/Card";
import { PageContainer } from "../../components/PageContainer";
import { LoadingState } from "../../components/LoadingState";
import Markdown from "react-markdown";
import { useComments } from "../../hooks/useComments";
import { FormSection } from "../../components/FormSection";
import { Button } from "../../components/Button";
import { useAuth } from "../../hooks/useAuth";
import { IconEllipsisMenu } from "../../components/Icons/IconEllipsisMenu";

function CommentList({
  comments,
  onUpdateComment,
  onDeleteComment,
  isAuthenticated,
  currentUserId,
}) {
  const [commentId, setCommentId] = useState(null);
  const [commentEditText, setCommentEditText] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(null);

  if (!comments?.length) {
    return (
      <Typography variant="h5" className={styles.text}>
        Nenhum comentário ainda.
      </Typography>
    );
  }

  const handleToggleMenu = (id) => {
    setMenuOpen((prev) => (prev === id ? null : id));
  };

  const handleStartEdit = (comment) => {
    setMenuOpen(null);
    setCommentId(comment.id);
    setCommentEditText(comment.text);
  };

  const handleCancelEdit = () => {
    setCommentId(null);
    setCommentEditText("");
  };

  const handleSaveEdit = async (commentId) => {
    if (!commentEditText.trim() || isSaving) return;

    setIsSaving(true);
    const ok = await onUpdateComment?.(commentId, {
      text: commentEditText.trim(),
    });

    setIsSaving(false);

    if (ok) {
      setCommentId(null);
      setCommentEditText("");
    }
  };

  const handleDelete = (commentId) => {
    setMenuOpen(null);
    onDeleteComment?.(commentId);
  };

  return (
    <ul>
      {comments.map((comment) => {
        const isEditing = commentId === comment.id;

        const isOwner =
          Boolean(isAuthenticated && currentUserId) &&
          comment.authorId === currentUserId;

        return (
          <li key={comment.id} className={styles.commentItem}>
            <div className={styles.cardAuthor}>
              <img
                src={comment.author?.avatar}
                alt={comment.author?.name || "Avatar do autor"}
                className={styles.commentImg}
              />
              <Typography
                variant="h4"
                className={`${styles.text} ${styles.authorName}`}
                title={comment.author?.name}
              >
                {comment.author?.name}
              </Typography>

              {isOwner && !isEditing && (
                <div className={styles.actionsMenu}>
                  <Button
                    type="button"
                    aria-label="Ações do comentário"
                    aria-expanded={menuOpen === comment.id}
                    onClick={() => handleToggleMenu(comment.id)}
                  >
                    <IconEllipsisMenu aria-hidden="true" />
                  </Button>

                  {menuOpen === comment.id && (
                    <div className={styles.menu}>
                      <Button
                        type="button"
                        onClick={() => handleStartEdit(comment)}
                        aria-label="Editar comentário"
                      >
                        <Typography variant="span">Editar</Typography>
                      </Button>
                      <Button
                        type="button"
                        onClick={() => handleDelete(comment.id)}
                        aria-label="Excluir comentário"
                      >
                        <Typography variant="span">Excluir</Typography>
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {isEditing ? (
              <div>
                <textarea
                  value={commentEditText}
                  onChange={(e) => setCommentEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && !isSaving) {
                      handleCancelEdit();
                    }
                  }}
                  rows={3}
                  disabled={isSaving}
                  aria-label="Texto do comentário em edição"
                  className={styles.commentText}
                />
                <div className={styles.editButtonContainer}>
                  <Button
                    type="button"
                    onClick={handleCancelEdit}
                    disabled={isSaving}
                    className={styles.editButton}
                    aria-label="Cancelar edição do comentário"
                  >
                    <Typography>Cancelar</Typography>
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleSaveEdit(comment.id)}
                    disabled={isSaving || !commentEditText.trim()}
                    className={styles.editButton}
                    aria-busy={isSaving}
                  >
                    <Typography>
                      {isSaving ? "Salvando..." : "Salvar"}
                    </Typography>
                  </Button>
                </div>
              </div>
            ) : (
              <Typography variant="h5" className={styles.text}>
                {comment.text}
              </Typography>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function DetailsPage() {
  const { slug } = useParams();

  return <DetailsStructure key={slug} slug={slug} />;
}

export const DetailsStructure = ({ slug }) => {
  const { getPost } = usePosts();
  const [post, setPost] = useState(null);
  const [loadedSlug, setLoadingSlug] = useState(null);
  const { hash } = useLocation();

  const { isAuthenticated, user } = useAuth();

  const {
    comments,
    isSubmitting,
    createComment,
    updateComment,
    deleteComment,
  } = useComments(post?.id, isAuthenticated);
  const [text, setText] = useState(() => {
    if (!slug) return;

    return sessionStorage.getItem(`comment_draft_${slug}`) || "";
  });

  const navigate = useNavigate();
  const location = useLocation();

  const draftKey = `comment_draft_${slug}`;

  const handleComment = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!isAuthenticated) {
      if (text.trim()) {
        sessionStorage.setItem(draftKey, text);
      }
      navigate("/auth/login", { state: { from: location }, replace: true });
      return;
    }

    if (!text.trim()) return;

    const created = await createComment(text);

    if (created) {
      setText("");
      sessionStorage.removeItem(draftKey);
    }
  };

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

  useEffect(() => {
    if (hash === "#comments" && !isLoading) {
      const commentsSection = document.getElementById("comments");
      commentsSection?.scrollIntoView({ behavior: "smooth" });
      commentsSection?.focus({ preventScroll: true });
    }
  }, [hash, isLoading]);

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

        <section id="comments" className={styles.commentContainer}>
          <Typography variant="h3" className={styles.text}>
            Comentários
          </Typography>

          <form onSubmit={handleComment}>
            <FormSection>
              <textarea
                name="commentText"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Escreva um comentário..."
                rows={3}
                disabled={isSubmitting}
                className={styles.commentText}
                aria-label="Escreva um comentário"
              />
              <Button
                type="submit"
                disabled={isSubmitting || (isAuthenticated && !text.trim())}
                className={styles.commentButton}
              >
                {isSubmitting
                  ? "Enviando..."
                  : !isAuthenticated
                    ? "Logar para comentar"
                    : "Comentar"}
              </Button>
            </FormSection>
          </form>

          {!isAuthenticated ? (
            <CommentList comments={post.comments} />
          ) : (
            <CommentList
              comments={comments}
              onUpdateComment={updateComment}
              onDeleteComment={deleteComment}
              isAuthenticated
              currentUserId={user?.id}
            />
          )}
        </section>
      </div>
    </PageContainer>
  );
};
