import Sidebar from "../Sidebar";
import styles from "./PageContainer.module.css";

const PageContainer = ({ children, containerClassName, wrapperClassName }) => {
  return (
    <div className={`${styles.container} ${containerClassName}`.trim()}>
      <Sidebar />
      <main className={`${styles.wrapper} ${wrapperClassName}`.trim()}>
        {children}
      </main>
    </div>
  );
};

export default PageContainer;
