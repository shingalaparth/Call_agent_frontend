import { routes } from "@/app/routes/paths";
import { ADMIN_ROLES } from "@/shared/constants/roles";

/**
 * Persists user identity and org/workspace context to localStorage.
 * Must be called before resolveUserHome so standAlone is set.
 */
export const storeUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.removeItem("standAlone");

  if (ADMIN_ROLES.includes(user?.role?.slug)) {
    localStorage.setItem("role", user?.role?.slug);
    return;
  }

  const organizations = user?.organization || [];
  if (organizations.length === 0) return;

  const savedOrg = localStorage.getItem("organization");
  const selectedOrg =
    organizations.find((org) => org._id === savedOrg) || organizations[0];

  const orgChanged = savedOrg !== selectedOrg._id;
  localStorage.setItem("organization", selectedOrg._id);
  localStorage.setItem("role", selectedOrg.role);

  if (selectedOrg.standAlone === true) {
    localStorage.setItem("standAlone", "true");
    localStorage.setItem("workspace", selectedOrg.workspace);
  } else if (orgChanged) {
    // Only clear workspace when org actually changes, not on every profile fetch
    localStorage.removeItem("workspace");
  }
};

/**
 * Returns the correct home route for a non-admin user.
 * Must be called after storeUser so localStorage reflects current state.
 */
export const resolveUserHome = (user) => {
  const isStandAlone = localStorage.getItem("standAlone") === "true";
  if (isStandAlone) return routes.wk.index;

  const organizations = user?.organization || [];
  const savedOrg = localStorage.getItem("organization");
  const org = organizations.find((o) => o._id === savedOrg) || organizations[0];

  return org ? routes.org.get(org.slug) : routes.wk.index;
};
