import styles from "./CardList.module.css";
import Card from "../Card";

const CardList = ({ projects }) => {
  return (
    <div className={styles.cards}>
      {projects.map((project) => (
        <Card key={project.id} project={project} />
      ))}
    </div>
  );
};

export default CardList;
