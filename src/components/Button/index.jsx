import styles from "./Button.module.css";

export const Button = ({
  children,
  variant = "default",
  className,
  icon: Icon,
  ...props
}) => {
  const baseClass = styles.button || "";
  const variantClass = styles[variant] || "";
  const combinedClass = `${baseClass} ${variantClass} ${className}`.trim();

  return (
    <button className={combinedClass} {...props}>
      {Icon && <Icon />}
      {children}
    </button>
  );
};
