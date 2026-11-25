import styles from "./PageContainer.module.css";
import { Sidebar } from "../Sidebar";

export const PageContainer = ({
  children,
  containerClassName,
  wrapperClassName,
}) => {
  return (
    <div className={`${styles.container} ${containerClassName}`.trim()}>
      <Sidebar />
      <main className={`${styles.wrapper} ${wrapperClassName}`.trim()}>
        {children}
      </main>
    </div>
  );
};
