// src/components/permissions/PermissionWrapper.jsx

const PermissionWrapper = ({ hasPermission, children }) => {
  if (!hasPermission) {
    return null; // hide UI if no permission
  }
  return children;
};

export default PermissionWrapper;



