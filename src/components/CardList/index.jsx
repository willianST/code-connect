import styles from "./CardList.module.css";
import { Card } from "../Card";

export const CardList = ({ posts = [], onDelete, onEdit }) => {
  return (
    <div className={styles.cards}>
      {posts.map((post) => (
        <Card key={post.id} post={post} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
};
