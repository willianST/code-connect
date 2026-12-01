export const focusFirstError = ({ nextErrors, refsMap }) => {
  if (!nextErrors || !refsMap) return;

  const firstErrorKey = Object.keys(nextErrors)[0];
  if (!firstErrorKey) return;

  const targetElement = refsMap[firstErrorKey]?.current;
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
    if (typeof targetElement.focus === "function") {
      targetElement.focus({ preventScroll: true });
    }
  }
  return;
};
