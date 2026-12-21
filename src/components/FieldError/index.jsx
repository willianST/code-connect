import styles from "./FieldError.module.css";
import { Typography } from "../Typography";

export const FieldError = ({ message }) => {
  if (!message) return null;

  return (
    <Typography variant="span" className={styles.errorText} aria-live="polite">
      {message}
    </Typography>
  );
};
