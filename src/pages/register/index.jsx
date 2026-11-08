import styles from "./Register.module.css";
import heroM from "../../assets/heroM-register.png";
import heroT from "../../assets/heroT-register.png";
import heroD from "../../assets/heroD-register.png";
import AuthStructure from "../../components/AuthStructure";
import InputField from "../../components/InputField";
import Typography from "../../components/Typography";

function Register() {
  const handelSumit = (e) => {
    e.preventDefault();

    console.log("Ok");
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
      footerLinkNav="/login"
      footerLinkText="Faça seu login!"
    >
      <InputField htmlFor="name" type="name" placeholder="exemplo@123">
        Nome
      </InputField>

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
      </div>
    </AuthStructure>
  );
}

export default Register;
