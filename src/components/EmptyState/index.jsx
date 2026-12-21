import { Link } from "react-router";
import { Typography } from "../Typography";

export const EmptyState = ({ message, actionLabel, actionTo }) => {
  return (
    <div>
      <Typography variant="p">{message}</Typography>
      {actionLabel && actionTo && <Link to={actionTo}>{actionLabel}</Link>}
    </div>
  );
};
