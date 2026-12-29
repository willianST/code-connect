import styles from "./EmptyState.module.css";
import { Link } from "react-router";
import { Typography } from "../Typography";

export const EmptyState = ({ message, actionLabel, actionTo }) => {
  return (
    <div>
      <Typography variant="p" className={styles.message}>
        {message}
      </Typography>
      {actionLabel && actionTo && (
        <Link to={actionTo} className={styles.actionLink}>
          {actionLabel}
        </Link>
      )}
    </div>
  );
};
