import styles from "./Card.module.css";

import Typography from "../Typography";
import { IconCode } from "../Icons/IconCode";
import { IconShare } from "../Icons/IconShare";
import { IconComment } from "../Icons/IconComment";

const Card = ({ project }) => {
  return (
    <section className={styles.cardContainer}>
      <header className={styles.cardImg}>
        <img src={project.image} alt={project.title} />
      </header> 
      <main className={styles.cardContent}>
        <Typography variant="h3">{project.title}</Typography>
        <Typography>{project.description}</Typography>
        <footer className={styles.cardFooter}>
          <div className={styles.cardActions}>
            <button className={styles.actionBtn}>
              <IconCode />
              <span>{project.codesCount}</span>
            </button>
            <button className={styles.actionBtn}>
              <IconShare />
              <span>{project.sharesCount}</span>
            </button>
            <button className={styles.actionBtn}>
              <IconComment />
              <span>{project.commentsCount}</span>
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

export default Card;
