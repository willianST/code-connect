import styles from "./Login.module.css";
import heroM from "../../assets/heroM-login.png";
import heroT from "../../assets/heroT-login.png";
import heroD from "../../assets/heroD-login.png";
import { NavLink as RouterNavLink } from "react-router";
import InputField from "../../components/InputField/index.jsx";
import Typography from "../../components/Typography/index.jsx";
import AuthStructure from "../../components/AuthStructure/index.jsx";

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
    <AuthStructure
      heroM={heroM}
      heroT={heroT}
      heroD={heroD}
      title="Login"
      subTitle="Boas-vindas! Faça seu login."
      onSubmit={handelSumit}
      legend="Informações de usuário"
      footerPromptText="Ainda não tem conta?"
      footerLinkNav="/register"
      footerLinkText="Crie seu cadastro!"
    >
      <InputField htmlFor="email" type="email" placeholder="exemplo@123">
        Email
      </InputField>

      <InputField htmlFor="password" type="password" placeholder="*******">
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
    </AuthStructure>
  );
}

export default Login;
