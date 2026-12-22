import styles from "./Card.module.css";
import { Typography } from "../Typography";
import { IconComment } from "../Icons/IconComment";
import { useState } from "react";
import { Button } from "../Button";
import { IconEllipsisMenu } from "../Icons/IconEllipsisMenu";
import { Link, useLocation, useNavigate } from "react-router";
import { usePosts } from "../../hooks/usePosts";
import { useAuth } from "../../hooks/useAuth";
import { IconThumbsUp } from "../Icons/IconThumbsUp";

export const Card = ({
  post,
  onDelete,
  onEdit,
  isDetailsPage = false,
  loadingDelete,
}) => {
  const { addLikes } = usePosts();
  const { isAuthenticated } = useAuth();
  const [likes, setLikes] = useState(post.likes);
  const [isLiking, setIsLiking] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hasActions = Boolean(onDelete || onEdit);

  const navigate = useNavigate();
  const location = useLocation();

  const handleEdit = () => {
    setMenuOpen(false);
    onEdit(post);
  };

  const handleDelete = async () => {
    try {
      await onDelete(post.id);
    } finally {
      setMenuOpen(false);
    }
  };

  const handleLike = async () => {
    if (isLiking) return;

    if (!isAuthenticated) {
      navigate("/auth/login", {
        state: {
          from: location.pathname,
          message: "Faça login para curtir posts.",
        },
      });
      return;
    }

    setIsLiking(true);
    try {
      const updatedPost = await addLikes(post.id);

      if (updatedPost && typeof updatedPost.likes === "number") {
        setLikes(updatedPost.likes);
      } else if (updatedPost) {
        setLikes((prev) => prev + 1);
      }
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <section className={styles.cardContainer}>
      <header className={styles.header}>
        <figure className={styles.figure}>
          <img src={post.cover} alt={post.title} />
        </figure>
      </header>
      <main className={styles.cardContent}>
        <Typography variant="h3">
          {isDetailsPage ? (
            post.title
          ) : (
            <Link to={`/details/${post.slug}`}>{post.title}</Link>
          )}
        </Typography>
        <Typography
          className={`${!isDetailsPage ? styles.descriptionClamped : ""}`}
          title={post.body}
        >
          {post.body}
        </Typography>
        <footer className={styles.cardFooter}>
          <div className={styles.cardActions}>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={handleLike}
              disabled={isLiking}
              aria-label={`Curtir post (${likes} curtidas)`}
            >
              <IconThumbsUp aria-hidden="true" />
              <span>{likes}</span>
            </button>
            <Link
              to={`/details/${post.slug}#comments`}
              tabIndex={0}
              className={styles.actionBtn}
              aria-label={`Comentar post (${post.comments?.length ?? 0} comentários)`}
            >
              <IconComment aria-hidden="true" />
              <span>{post.comments?.length}</span>
            </Link>
          </div>

          {hasActions ? (
            <div className={styles.actionsMenu}>
              <Button
                type="button"
                aria-label="Ações do post"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <IconEllipsisMenu aria-hidden="true" />
              </Button>

              {menuOpen && (
                <div className={styles.menu} role="menu">
                  <Button type="button" role="menuitem" onClick={handleEdit}>
                    <Typography variant="span">Atualizar</Typography>
                  </Button>
                  {onDelete && (
                    <Button
                      type="button"
                      role="menuitem"
                      disabled={loadingDelete}
                      aria-busy={loadingDelete}
                      onClick={handleDelete}
                    >
                      <Typography variant="span">
                        {loadingDelete ? "Apagando..." : "Apagar"}
                      </Typography>
                    </Button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className={styles.cardAuthor}>
              <img
                src={post.author?.avatar}
                alt=""
                className={styles.authorImg}
              />
              <Typography>{post.author?.name}</Typography>
            </div>
          )}
        </footer>
      </main>
    </section>
  );
};
