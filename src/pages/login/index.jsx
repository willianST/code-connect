import styles from "./Login.module.css";
import heroM from "../../assets/heroM-login.png";
import heroT from "../../assets/heroT-login.png";
import heroD from "../../assets/heroD-login.png";
import github from "../../assets/github.png";
import gmail from "../../assets/gmail.png";
import Button from "../../components/Button";
import { IconArrowFoward } from "../../components/Icons/IconArrowFoward";
import { IconAssignement } from "../../components/Icons/IconAssignement";
import { NavLink as RouterNavLink } from "react-router";
import InputField from "../../components/InputField/index.jsx";
import AuthImgHeader from "../../components/AuthImgHeader/index.jsx";
import Typography from "../../components/Typography/index.jsx";
import FormSection from "../../components/FormSection/index.jsx";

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
    <div className={styles.wrapper}>
    <div className={styles.container}>
      <AuthImgHeader heroM={heroM} heroT={heroT} heroD={heroD} />

      <main>
        <div className={styles.header}>
          <Typography variant="h2">Login</Typography>
          <Typography variant="h3">Boas-vindas! Faça seu login.</Typography>
        </div>

        <form onSubmit={handelSumit}>
          <FormSection
            className={styles.fieldset}
            legend="Informações de usuário"
          >
            <InputField htmlFor="email" type="email" placeholder="exemplo@123">
              Email
            </InputField>

            <InputField
              htmlFor="password"
              type="password"
              placeholder="*******"
            >
              Senha
            </InputField>

            <div className={styles.optionsRow}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox"></input>
                <span className={styles.checkmarkBox}></span>
                <Typography variant="h5">Lembrar-me</Typography>
              </label>

              <RouterNavLink to="#">
                <Typography variant="h5">Esqueci a senha</Typography>
              </RouterNavLink>
            </div>

            <Button variant="glowGreen" type="submit">
              Login
              <IconArrowFoward />
            </Button>
          </FormSection>
        </form>

        <footer>
          <div className={styles.socialLogin}>
            <div className={styles.divider}>
              <Typography variant="h5">ou entre com outras contas</Typography>
            </div>
            <div className={styles.socialButtons}>
              <Button>
                <img src={github} alt="Github" />
                <Typography variant="h6">Github</Typography>
              </Button>
              <Button>
                <img src={gmail} alt="Gmail" />
                <Typography variant="h6">Gmail</Typography>
              </Button>
            </div>
          </div>

          <div className={styles.registerPrompt}>
            <Typography variant="h5">Ainda não tem conta?</Typography>
            <RouterNavLink to="/register">
              <Typography variant="h4" className={styles.registerNav}>
                Crie seu cadastro! <IconAssignement />
              </Typography>
            </RouterNavLink>
          </div>
        </footer>
      </main>
    </div>
    </div>
  );
}

export default Login;
