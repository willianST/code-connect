import styles from "./Typography.module.css";

const Typography = ({
  children,
  className = "",
  variant = "p",
  color,
  ...props
}) => {
const allowedTags = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    h5: "h5",
    h6: "h6",
  };

  const Tag = allowedTags[variant] || "p";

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
