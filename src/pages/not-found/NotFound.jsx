import { Typography } from "../../components/Typography";
import styles from "./NotFound.module.css";
import { Link } from "react-router";

export const NotFound = () => {
  return (
    <main className={styles.container}>
      <div className={styles.wrapper}>
        <Typography variant="h1" className={styles.title}>
          404 - Página não encontrada
        </Typography>
        <Link to="/" className={styles.link}>
          Voltar para a página inicial
        </Link>
      </div>
    </main>
  );
};
