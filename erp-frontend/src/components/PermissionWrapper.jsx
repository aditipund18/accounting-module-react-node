import { PERMISSIONS } from "../config/permissions";
import { useAuth } from "../context/AuthContext";

const PermissionWrapper = ({ module, action, children }) => {
  const { user } = useAuth();

  const allowed =
    PERMISSIONS[user.role]?.[module]?.[action];

  if (!allowed) return null;

  return children;
};

export default PermissionWrapper;
