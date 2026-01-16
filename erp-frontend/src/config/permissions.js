export const PERMISSIONS = {
  ADMIN: {
    leads: {
      view: true,
      create: true,
      edit: true,
      delete: true,
    },
  },
  MANAGER: {
    leads: {
      view: true,
      create: true,
      edit: true,
      delete: false,
    },
  },
  EMPLOYEE: {
    leads: {
      view: true,
      create: false,
      edit: false,
      delete: false,
    },
  },
};
