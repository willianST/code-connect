import styles from "./Profile.module.css";
import Button from "../Button";
import Typography from "../Typography";

const ProfileHeader = ({ user }) => {
  return (
    <section className={styles.userAccount}>
      <img
        src={user.avatar}
        alt={`Foto de perfil de ${user.name}`}
        className={styles.userImg}
      />
      <div className={styles.follow}>
        <Typography variant="h3" className={styles.followText}>
          {user.username}
        </Typography>
        <Button variant="outlineSubtle">Seguir</Button>
      </div>
      <div className={styles.userBibliography}>
        <Typography variant="h2" className={styles.userName}>
          {user.name}
        </Typography>
        <Typography className={styles.userText}>{user.bio}</Typography>
        <div className={styles.projects}>
          <Typography>{user.projectsCount} Projetos</Typography>
          <Typography>{user.connectionsCount} Conexões</Typography>
        </div>
      </div>
      <hr />
    </section>
  );
};

export default ProfileHeader;
