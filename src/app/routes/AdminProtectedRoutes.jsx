import { routes } from "@/app/routes/paths";
import { getProfileDetailsApi } from "@/features/users/store/userSlice";
import AdminLayout from "@/layout/AdminLayout";
import { ADMIN_ROLES } from "@/shared/constants/roles";
import { resolveUserHome, storeUser } from "@/shared/utils/auth";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";

const AdminProtectedRoutes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isValidating, setIsValidating] = useState(true);
  const hasValidated = useRef(false);

  const searchParams = new URLSearchParams(window.location.search);
  const accessToken = searchParams.get("access");
  const localToken = localStorage.getItem("accessToken");

  useEffect(() => {
    localStorage.removeItem("organization");
    localStorage.removeItem("workspace");
  }, []);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
      const url = new URL(window.location.href);
      url.searchParams.delete("access");
      window.history.replaceState({}, "", url.toString());
    }

    if (accessToken || localToken) {
      dispatch(getProfileDetailsApi()).then(({ data: response = {} }) => {
        const user = response?.data;
        const status = response?.status_code;

        if (status === 200 && ADMIN_ROLES.includes(user?.role?.slug)) {
          localStorage.setItem("role", user?.role?.slug);
          localStorage.setItem("user", JSON.stringify(user));
        } else if (status === 401) {
          localStorage.clear();
          sessionStorage.clear();
          navigate(routes.auth.login);
        } else if (status === 200) {
          // Authenticated but not admin — resolve their actual home and redirect
          storeUser(user);
          navigate(resolveUserHome(user), { replace: true });
        }

        hasValidated.current = true;
        setIsValidating(false);
      });
    } else {
      navigate(routes.auth.login);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isValidating) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto mb-2" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
};

export default AdminProtectedRoutes;
