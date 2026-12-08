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
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../hooks/userAuth.js";
import { focusFirstError } from "../../utils/focusFirstError.js";
import { FieldError } from "../../components/FieldError/index.jsx";

export const LoginPage = () => {
  const { login, authMessage, clearAuthMessage } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({});
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  const [routeMessage] = useState(
    () => location.state?.message || authMessage || "",
  );

  const alertMessage = loginError || routeMessage;

  useEffect(() => {
    if (authMessage) {
      clearAuthMessage();
    }
  }, [authMessage, clearAuthMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setLoginError("");

    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = "Informe o email.";
    }

    if (!password.trim()) {
      nextErrors.password = "Digite sua senha.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const refsMap = {
        email: emailRef,
        password: passwordRef,
      };

      focusFirstError({ nextErrors, refsMap });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login(email, password, remember);

      if (result?.success) {
        navigate(from, { replace: true });
      } else {
        setLoginError(result.error || "Email ou senha incorretos.");
      }
    } catch {
      setLoginError("Erro ao tentar entrar. Tente novamente.");
    } finally {
      setIsSubmitting(false);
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
      isSubmitting={isSubmitting}
      legend="Informações de usuário"
      footerPromptText="Ainda não tem conta?"
      footerLinkNav="/auth/register"
      footerLinkText="Crie seu cadastro!"
    >
      {alertMessage && (
        <Typography variant="span" className={styles.alert}>
          {alertMessage}
        </Typography>
      )}
      <InputField
        htmlFor="email"
        type="email"
        placeholder="exemplo@123"
        className={errors.email ? styles.inputError : ""}
        ref={emailRef}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setErrors((prev) => (prev.email ? { ...prev, email: "" } : prev));
        }}
      >
        Email
      </InputField>
      <FieldError message={errors.email} />

      <InputField
        htmlFor="password"
        type="password"
        placeholder="*******"
        className={errors.password ? styles.inputError : ""}
        ref={passwordRef}
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setErrors((prev) =>
            prev.password ? { ...prev, password: "" } : prev,
          );
        }}
      >
        Senha
      </InputField>
      <FieldError message={errors.password} />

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
