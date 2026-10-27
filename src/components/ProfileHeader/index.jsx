import styles from "./ProfileHeader.module.css";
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
      <div>
        <div className={styles.follow}>
          <Typography variant="h3" className={styles.followName}>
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
      </div>
    </section>
  );
};

export default ProfileHeader;
