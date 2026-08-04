import { routes } from "@/app/routes/paths";
import { signOutAPI } from "@/features/auth/store/authSlice";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import { Loader, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SignOut = ({ collapsed, className = "" }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { signOut } = useSelector((state) => state?.auth);

  const handleSignOut = async () => {
    await dispatch(signOutAPI()).then((res) => {
      if (res?.data?.status_code) {
        localStorage.clear();
        sessionStorage.clear();
        navigate(routes.auth.login);
      }
    });
  };

  return (
    <ShowToolTip
      tooltipContent="Sign out of your account"
      disabled={!collapsed}
    >
      <Button
        variant="outline"
        size="default"
        className={`w-full gap-2 border-border/50 hover:bg-destructive hover:text-destructive-foreground ${className}`}
        onClick={handleSignOut}
      >
        {signOut?.loading ? (
          <>
            <Loader className="h-4 w-4" />
            {!collapsed && "Signing Out..."}
          </>
        ) : (
          <>
            <LogOut className="h-4 w-4" />
            {!collapsed && "Sign Out"}
          </>
        )}
      </Button>
    </ShowToolTip>
  );
};

export default SignOut;
