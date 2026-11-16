import styles from "./Register.module.css";
import heroM from "../../assets/heroM-register.png";
import heroT from "../../assets/heroT-register.png";
import heroD from "../../assets/heroD-register.png";
import AuthStructure from "../../components/AuthStructure";
import InputField from "../../components/InputField";
import Typography from "../../components/Typography";
import { useAuth } from "../../hooks/userAuth";
import { useState } from "react";
import { useNavigate } from "react-router";

function RegisterPage() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();

  const handelSumit = async (e) => {
    e.preventDefault();

    const result = await register(email, password, name, remember);

    if (result.success) {
      console.log("Registro feito com sucesso!", result.data);
      navigate("/");
    } else {
      console.error("Erro no registro:", result.error);
    }
  };

  return (
    <AuthStructure
      heroM={heroM}
      heroT={heroT}
      heroD={heroD}
      title="Cadastro"
      subTitle="Olá! Preencha seus dados."
      onSubmit={handelSumit}
      legend="Informações para criar conta"
      footerPromptText="Já tem conta?"
      footerLinkNav="/auth/login"
      footerLinkText="Faça seu login!"
    >
      <InputField
        htmlFor="name"
        type="name"
        placeholder="exemplo@123"
        value={name}
        onChange={(e) => setName(e.target.value)}
      >
        Nome
      </InputField>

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
          ></input>
          <span className={styles.checkmarkBox}></span>
          <Typography variant="h5">Lembrar-me</Typography>
        </label>
      </div>
    </AuthStructure>
  );
}

export default RegisterPage;
