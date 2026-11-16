import styles from "./InputField.module.css";

const InputField = ({ children, htmlFor, type, placeholder, ...props }) => {
  return (
    <div className={styles.inputGroup}>
      <label htmlFor={htmlFor}>{children}</label>
      <input
        id={htmlFor}
        name={htmlFor}
        type={type}
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
};

export default InputField;
