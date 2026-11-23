import styles from "./Card.module.css";
import { Typography } from "../Typography";
import { IconCode } from "../Icons/IconCode";
import { IconComment } from "../Icons/IconComment";

export const Card = ({ project }) => {
  return (
    <section className={styles.cardContainer}>
      <header className={styles.header}>
        <figure className={styles.figure}>
          <img src={project.cover} alt={project.title} />
        </figure>
      </header>
      <main className={styles.cardContent}>
        <Typography variant="h3">{project.title}</Typography>
        <Typography>{project.body}</Typography>
        <footer className={styles.cardFooter}>
          <div className={styles.cardActions}>
            <button className={styles.actionBtn}>
              <IconCode />
              <span>{project.likes}</span>
            </button>
            <button className={styles.actionBtn}>
              <IconComment />
              <span>{project.comments?.length}</span>
            </button>
          </div>

          <div className={styles.cardAuthor}>
            <img
              src={project.author.avatar}
              alt="Avatar"
              className={styles.authorImg}
            />
            <Typography>{project.author.name}</Typography>
          </div>
        </footer>
      </main>
    </section>
  );
};
