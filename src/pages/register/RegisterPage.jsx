import styles from "./Register.module.css";
import heroM from "../../assets/heroM-register.png";
import heroT from "../../assets/heroT-register.png";
import heroD from "../../assets/heroD-register.png";
import { AuthStructure } from "../../components/AuthStructure";
import { InputField } from "../../components/InputField";
import { Typography } from "../../components/Typography";
import { useAuth } from "../../hooks/useAuth";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { focusFirstError } from "../../utils/focusFirstError";
import { FieldError } from "../../components/FieldError";

export const RegisterPage = () => {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [registerError, setRegisterError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setRegisterError("");

    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Informe seu nome.";
    }

    if (!email.trim()) {
      nextErrors.email = "Informe o email.";
    }

    if (!password.trim()) {
      nextErrors.password = "Digite sua senha.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const refsMap = {
        name: nameRef,
        email: emailRef,
        password: passwordRef,
      };

      focusFirstError({ nextErrors, refsMap });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await register(email, password, name, remember);

      if (result?.success) {
        navigate("/", { replace: true });
      } else {
        setRegisterError(
          result?.error || "Não foi possível concluir o cadastro.",
        );
      }
    } catch {
      setRegisterError("Erro ao tentar se registrar. Tente novamente");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthStructure
      heroM={heroM}
      heroT={heroT}
      heroD={heroD}
      title="Cadastro"
      subTitle="Olá! Preencha seus dados."
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel="Criar conta"
      submittingLabel="Criando conta..."
      legend="Informações para criar conta"
      footerPromptText="Já tem conta?"
      footerLinkNav="/auth/login"
      footerLinkText="Faça seu login!"
    >
      {registerError && (
        <Typography variant="span" className={styles.alert}>
          {registerError}
        </Typography>
      )}
      <InputField
        htmlFor="name"
        type="text"
        placeholder="Digite seu nome"
        className={errors.name ? styles.inputError : ""}
        ref={nameRef}
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setErrors((prev) => (prev.name ? { ...prev, name: "" } : prev));
        }}
      >
        Nome
      </InputField>
      <FieldError message={errors.name} />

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
      </div>
    </AuthStructure>
  );
};
