import styles from "./Login.module.css";
import heroM from "../../assets/heroM-login.png";
import heroT from "../../assets/heroT-login.png";
import heroD from "../../assets/heroD-login.png";
import {
  NavLink as RouterNavLink,
  useLocation,
  useNavigate,
} from "react-router";
import { InputField } from "../../components/InputField/index.jsx";
import { Typography } from "../../components/Typography/index.jsx";
import { AuthStructure } from "../../components/AuthStructure/index.jsx";
import { useState } from "react";
import { useAuth } from "../../hooks/userAuth.js";

export const LoginPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  const message = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await login(email, password, remember);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      console.error("Erro ao fazer login:", result.error);
    }
  };

  return (
    <AuthStructure
      heroM={heroM}
      heroT={heroT}
      heroD={heroD}
      title="Login"
      subTitle="Boas-vindas! Faça seu login."
      onSubmit={handleSubmit}
      legend="Informações de usuário"
      footerPromptText="Ainda não tem conta?"
      footerLinkNav="/auth/register"
      footerLinkText="Crie seu cadastro!"
    >
      {message && (
        <Typography variant="span" className={styles.alert}>
          {message}
        </Typography>
      )}
      <InputField
        htmlFor="email"
        type="email"
        placeholder="exemplo@123"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      >
        Email
      </InputField>

      <InputField
        htmlFor="password"
        type="password"
        placeholder="*******"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      >
        Senha
      </InputField>

      <div className={styles.optionsRow}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <span className={styles.checkmarkBox}></span>
          <Typography variant="h5">Lembrar-me</Typography>
        </label>

        <RouterNavLink to="#">
          <Typography variant="h5">Esqueci a senha</Typography>
        </RouterNavLink>
      </div>
    </AuthStructure>
  );
};
