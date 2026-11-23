import styles from "./CardList.module.css";
import { Card } from "../Card";

export const CardList = ({ projects }) => {
  return (
    <div className={styles.cards}>
      {projects.map((project) => (
        <Card key={project.id} project={project} />
      ))}
    </div>
  );
};
