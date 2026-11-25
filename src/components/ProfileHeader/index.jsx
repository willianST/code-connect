import styles from "./ProfileHeader.module.css";
import { Button } from "../Button";
import { Typography } from "../Typography";

export const ProfileHeader = ({ user }) => {
  const userBio = {
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    projectsCount: 3,
    connectionsCount: 25,
  };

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
          <Typography className={styles.userText}>{userBio.bio}</Typography>
          <div className={styles.projects}>
            <Typography>{userBio.projectsCount} Projetos</Typography>
            <Typography>{userBio.connectionsCount} Conexões</Typography>
          </div>
        </div>
      </div>
    </section>
  );
};
