import { routes } from "@/app/routes/paths";
import { getProfileDetailsApi } from "@/features/users/store/userSlice";
import Layout from "@/layout/layout";
import { ADMIN_ROLES } from "@/shared/constants/roles";
import { resolveUserHome, storeUser } from "@/shared/utils/auth";
import { getCustomPageId } from "@/shared/utils/url";
import Clarity from "@microsoft/clarity";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const orgBase = routes.org.index;

const ProtectedRoutes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [isValidating, setIsValidating] = useState(true);
  const hasValidated = useRef(false);

  const searchParams = new URLSearchParams(window.location.search);
  const accessToken = searchParams.get("access");
  const localToken = localStorage.getItem("accessToken");
  const organization = localStorage.getItem("organization") || null;

  const handleValidation = () => {
    setTimeout(() => {
      hasValidated.current = true;
      setIsValidating(false);
    }, 500);
  };


  const handleRedirect = (user) => {
    const isRoot = pathname === "/";
    const isOrgBase = pathname === orgBase || pathname === `${orgBase}/`;
    const isStandAlone = localStorage.getItem("standAlone") === "true";
    const organizations = user?.organization || [];

    // Super Admin
    if (ADMIN_ROLES.includes(user?.role?.slug)) {
      const org = localStorage.getItem("organization");
      const workspace = localStorage.getItem("workspace");
      if (isRoot || isOrgBase || (pathname.startsWith(orgBase) && !org) || (pathname.startsWith("/workspace") && !workspace)) {
        navigate(routes.admin.index);
      }
      handleValidation();
      return;
    }

    // Standalone
    if (isStandAlone) {
      if (isRoot || pathname.startsWith("/organization")) {
        navigate(routes.wk.index);
      }
      handleValidation();
      return;
    }

    // Workspace routes — need both workspace + org on cold load
    if (pathname.startsWith("/workspace")) {
      const workspace = localStorage.getItem("workspace") || null;
      const currentOrganization = localStorage.getItem("organization") || null;
      if (!workspace || !currentOrganization) {
        const org =
          organizations.find((o) => o._id === organization) || organizations[0];
        navigate(org ? routes.org.get(org.slug) : routes.auth.login);
        handleValidation();
        return;
      }
      handleValidation();
      return;
    }

    // Org routes + root
    if (isRoot || isOrgBase) {
      navigate(resolveUserHome(user));
      handleValidation();
      return;
    }

    handleValidation();
  };

  const handleUser = () => {
    dispatch(getProfileDetailsApi()).then(({ data: response = {} }) => {
      const user = response?.data;
      const status = response?.status_code;
      if (status === 200) {
        // Empty organization (non-admin) means onboarding isn't finished.
        const organizations = user?.organization || [];
        const isAdmin = ADMIN_ROLES.includes(user?.role?.slug);
        if (
          !isAdmin &&
          Array.isArray(organizations) &&
          organizations.length === 0
        ) {
          storeUser(user);
          navigate(routes.auth.signup);
          handleValidation();
          return;
        }
        storeUser(user);
        handleRedirect(user);
      } else if (status === 401) {
        localStorage.clear();
        sessionStorage.clear();
        navigate(routes.auth.login);
        handleValidation();
      } else {
        localStorage.clear();
        sessionStorage.clear();
        navigate(routes.auth.login);
        handleValidation();
      }
    });
  };

  const handleClarity = () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user || !window?.clarity) return;

    const customeId = user?._id;
    const friendlyName = user?.email;
    const customPageId = getCustomPageId(pathname);

    Clarity.identify(customeId, null, customPageId, friendlyName);
  };

  const checkCriticalStorage = () => {
    const org = localStorage.getItem("organization") || null;
    const workspace = localStorage.getItem("workspace") || null;
    const isWorkspaceRoute = pathname.startsWith("/workspace");

    if (org && (workspace || !isWorkspaceRoute)) return;

    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const isSuperAdmin = ADMIN_ROLES.includes(storedUser?.role?.slug);

    if (isSuperAdmin) {
      navigate(routes.admin.index);
      return;
    }

    const currentOrg =
      storedUser?.organization?.find((o) => o._id === org) ||
      storedUser?.organization?.[0];

    if (currentOrg) {
      localStorage.setItem("organization", currentOrg._id);
      localStorage.setItem("role", currentOrg.role);
      window.location.href = routes.org.get(currentOrg.slug);
    } else {
      window.location.reload();
    }
  };

  useEffect(() => {
    if (pathname.startsWith(orgBase)) {
      localStorage.removeItem("workspace");
    }

    handleClarity();

    if (!hasValidated.current) return;

    checkCriticalStorage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
      const url = new URL(window.location.href);
      url.searchParams.delete("access");
      window.history.replaceState({}, "", url.toString());
    }

    if (accessToken || localToken) {
      handleUser();
    } else {
      navigate(routes.auth.login);
      handleValidation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isValidating) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto mb-2"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default ProtectedRoutes;
