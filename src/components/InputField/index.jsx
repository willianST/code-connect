import styles from "./InputField.module.css";

export const InputField = ({
  children,
  htmlFor,
  type,
  placeholder,
  className,
  ...props
}) => {
  return (
    <div className={styles.inputGroup}>
      <label htmlFor={htmlFor}>{children}</label>
      <input
        id={htmlFor}
        name={htmlFor}
        type={type}
        placeholder={placeholder}
        className={className}
        {...props}
      />
    </div>
  );
};
