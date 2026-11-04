import styles from "./Login.module.css";
import heroM from "../../assets/heroM-login.png";
import heroT from "../../assets/heroT-login.png";
import heroD from "../../assets/heroD-login.png";
import logo from "../../assets/logo.png";
import github from "../../assets/github.png";
import gmail from "../../assets/gmail.png";
import Hero from "../../components/Hero/index.jsx";
import Button from "../../components/Button";
import { IconArrowFoward } from "../../components/Icons/IconArrowFoward";
import { IconAssignement } from "../../components/Icons/IconAssignement";
import Typography from "../../components/Typography";
import { NavLink as RouterNavLink } from "react-router";

function Login() {
  const user = {
    email: "teste@alura",
    password: "teste",
  };

  const handelSumit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const emailInput = formData.get("email");
    const passwordInput = formData.get("password");

    if (emailInput === user.email && passwordInput === user.password) {
      console.log("login efetuado com sucesso");
    } else {
      console.error("Erro: Email ou Senha incorretos");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.heroContainer}>
        <Hero
          heroM={heroM}
          heroT={heroT}
          heroD={heroD}
          className={styles.heroLogin}
        />
        <img
          src={logo}
          alt="Logo Code Connect"
          className={styles.logoOverlay}
        />
      </div>

      <main>
        <div className={styles.header}>
          <Typography variant="h2">Login</Typography>
          <Typography variant="h3">Boas-vindas! Faça seu login.</Typography>
        </div>

        <form onSubmit={handelSumit}>
          <fieldset className={styles.fieldset}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="exemplo@123"
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Senha</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="*******"
              />
            </div>

            <div className={styles.optionsRow}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox"></input>
                <span className={styles.checkmarkBox}></span>
                <span>Lembrar-me</span>
              </label>

              <RouterNavLink to="#">
                <span>Esqueci a senha</span>
              </RouterNavLink>
            </div>

            <Button variant="glowGreen" type="submit">
              Login
              <IconArrowFoward />
            </Button>
          </fieldset>
        </form>

        <footer>
          <div className={styles.socialLogin}>
            <div className={styles.divider}>
              <span>ou entre com outras contas</span>
            </div>
            <div className={styles.socialButtons}>
              <Button>
                <img src={github} alt="Github" />
                <span>Github</span>
              </Button>
              <Button>
                <img src={gmail} alt="Gmail" />
                <span>Gmail</span>
              </Button>
            </div>
          </div>

          <div className={styles.registerPrompt}>
            <span>Ainda não tem conta?</span>
            <RouterNavLink to="#">
              Crie seu cadastro!
              <IconAssignement />
            </RouterNavLink>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Login;
