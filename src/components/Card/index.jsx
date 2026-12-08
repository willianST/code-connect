import styles from "./Card.module.css";
import { Typography } from "../Typography";
import { IconCode } from "../Icons/IconCode";
import { IconComment } from "../Icons/IconComment";
import { useState } from "react";
import { Button } from "../Button";
import { IconEllipsisMenu } from "../Icons/IconEllipsisMenu";
import { Link } from "react-router";

export const Card = ({
  post,
  onDelete,
  onEdit,
  isDetailsPage = false,
  loadingDelete,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const hasActions = Boolean(onDelete || onEdit);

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
        >
          {post.body}
        </Typography>
        <footer className={styles.cardFooter}>
          <div className={styles.cardActions}>
            <button className={styles.actionBtn}>
              <IconCode />
              <span>{post.likes}</span>
            </button>
            <button className={styles.actionBtn}>
              <IconComment />
              <span>{post.comments?.length}</span>
            </button>
          </div>

          {hasActions ? (
            <div className={styles.actionsMenu}>
              <Button
                type="button"
                aria-label="Ações do post"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <IconEllipsisMenu />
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
                src={post.author.avatar}
                alt=""
                className={styles.authorImg}
              />
              <Typography>{post.author.name}</Typography>
            </div>
          )}
        </footer>
      </main>
    </section>
  );
};
