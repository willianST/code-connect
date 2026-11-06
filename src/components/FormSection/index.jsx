import styles from "./FormSection.module.css"

const FormSection = ({ className, legend, children }) => {
  return (
    <fieldset className={className}>
      <legend className={styles.legend}>{legend}</legend>
      {children}
    </fieldset>
  );
};

export default FormSection;
