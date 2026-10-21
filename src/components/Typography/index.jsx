import styles from "./Typography.module.css";

const Typography = ({ children, className = "", variant = "p", ...props }) => {
  let Tag;
  switch (variant) {
    case "h1":
    case "h2":
    case "h3":
      Tag = variant;
      break;
    default:
      Tag = "p";
      break;
  }

  const variantClass = styles[variant] || "";
  const combinedClass = `${variantClass} ${className}`.trim();

  return (
    <Tag className={combinedClass} {...props}>
      {children}
    </Tag>
  );
};

export default Typography;
