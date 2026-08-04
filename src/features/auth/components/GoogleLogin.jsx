import { Button } from "@/shared/ui/button";
import { googleLoginAPI } from "@/features/auth/store/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { GoogleIcon } from "@/shared/components/icons";
import { useEffect } from "react";
import toast from "react-hot-toast";

const GoogleLogin = () => {
  const dispatch = useDispatch();
  const searchParams = new URLSearchParams(window.location.search);
  const error = searchParams.get("error");
  const { googleLogin } = useSelector((state) => state?.auth || {});

  const handleGoogleLogin = () => {
    if (googleLogin?.loading) return;
    dispatch(googleLoginAPI()).then((res) => {
      if (res?.data?.data) {
        window.location.replace(res?.data?.data);
      }
    });
  };

  //show error when user doesnt exists in database
  useEffect(() => {
    if (error) {
      toast.error(error);
      const url = new URL(window.location.href);
      url.searchParams.delete("error");
      window.history.replaceState({}, "", url.toString());
    }
  }, [error]);

  return (
    <Button
      onClick={handleGoogleLogin}
      variant="outline"
      className="w-full text-base font-medium"
      type="button"
      size="lg"
      disabled={!!googleLogin?.loading}
      aria-busy={!!googleLogin?.loading}
    >
      <div className="flex items-center gap-3">
        <GoogleIcon />
        <span>
          {googleLogin?.loading ? "Redirecting..." : "Continue with Google"}
        </span>
      </div>
    </Button>
  );
};

export default GoogleLogin;
