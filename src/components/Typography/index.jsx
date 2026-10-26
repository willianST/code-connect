import styles from "./Typography.module.css";

const Typography = ({
  children,
  className = "",
  variant = "p",
  color,
  ...props
}) => {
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

  const getColor = () => {
    const style = {};
    const colorValue = color ? `var(${color})` : "var(--offwhite)";
    style["--typography-color"] = colorValue;
    return style;
  };

  return (
    <Tag className={combinedClass} style={getColor()} {...props}>
      {children}
    </Tag>
  );
};

export default Typography;
