import styles from "./LoadingState.module.css";
import { PageContainer } from "../PageContainer";
import { Typography } from "../Typography";

export const LoadingState = ({ children }) => {
  return (
    <PageContainer>
      <div className={styles.wrapper} role="status" aria-live="polite">
        <Typography>{children}</Typography>
      </div>
    </PageContainer>
  );
};
