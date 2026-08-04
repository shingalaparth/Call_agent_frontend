import { routes } from "@/app/routes/paths";
import {
  registerSendOtpAPI,
  registerVerifyOtpAPI,
} from "@/features/auth/store/authSlice";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Mail, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import { z } from "zod";

const defaultValues = {
  first_name: "",
  last_name: "",
  email: "",
  otp: "",
};

const schema = z.object({
  first_name: z.string().trim().min(1, "First name is required"),
  last_name: z.string().trim().min(1, "Last name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Please enter a valid email address")),
  otp: z
    .string()
    .regex(/^\d{4}$/, "OTP must be 4 digits")
    .or(z.literal(""))
    .optional(),
});

const RegisterForm = ({ onVerified }) => {
  const dispatch = useDispatch();
  const { register: registerState } = useSelector((state) => state?.auth || {});

  const [showOtpField, setShowOtpField] = useState(false);
  const [accountError, setAccountError] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [canResend, setCanResend] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    resetField,
  } = useForm({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  const email = watch("email");

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && showOtpField) {
      setCanResend(true);
    }
  }, [countdown, showOtpField]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  const sendOtp = (data) =>
    dispatch(
      registerSendOtpAPI({
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name,
      }),
    );

  const handleSendOtp = handleSubmit((data) => {
    if (registerState?.sendOtp?.loading) return;
    setAccountError("");

    sendOtp(data).then((res) => {
      if (!res?.error) {
        setShowOtpField(true);
        setCountdown(300);
        setCanResend(false);
      } else if (res?.status === 409) {
        setAccountError(res.message);
      }
    });
  });

  const handleResendOtp = handleSubmit((data) => {
    if (!canResend || registerState?.sendOtp?.loading) return;

    sendOtp(data).then((res) => {
      if (!res?.error) {
        setCountdown(300);
        setCanResend(false);
        resetField("otp");
      }
    });
  });

  const handleVerifyOtp = handleSubmit((data) => {
    if (registerState?.verifyOtp?.loading) return;

    dispatch(registerVerifyOtpAPI(data.email, data.otp)).then((res) => {
      if (!res?.error && res?.data?.data) {
        localStorage.setItem("accessToken", res.data.data);
        onVerified();
      }
    });
  });

  const editDetails = () => {
    setShowOtpField(false);
    resetField("otp");
    setCountdown(0);
    setCanResend(false);
  };

  return (
    <form className="space-y-4">
      {!showOtpField && (
        <div className="grid grid-cols-2 gap-3">
          <InputField
            label="First name"
            required
            placeholder="First name"
            {...register("first_name")}
            error={errors.first_name?.message}
          />
          <InputField
            label="Last name"
            required
            placeholder="Last name"
            {...register("last_name")}
            error={errors.last_name?.message}
          />
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <InputField
              label="Email"
              required
              type="email"
              placeholder="Enter your email"
              disabled={showOtpField || registerState?.sendOtp?.loading}
              {...register("email")}
              error={errors.email?.message}
            />
          </div>
          {showOtpField && (
            <Button
              onClick={editDetails}
              variant="outline"
              size="sm"
              type="button"
            >
              <Edit className="w-4 h-4" />
            </Button>
          )}
        </div>
        {accountError && (
          <div className="flex flex-col gap-1">
            <p className="text-destructive text-sm">{accountError}</p>
            <RouterLink
              to={routes.auth.login}
              className="text-sm font-medium text-primary hover:underline w-fit"
            >
              Log in instead →
            </RouterLink>
          </div>
        )}
      </div>

      {showOtpField && (
        <div className="space-y-2">
          <InputField
            type="text"
            inputMode="numeric"
            placeholder="Enter 4-digit OTP"
            {...register("otp", {
              onChange: (e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 4);
                e.target.value = value;
              },
            })}
            error={errors.otp?.message}
            maxLength={4}
          />

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">OTP sent to {email}</p>
            <div className="flex items-center gap-2">
              {countdown > 0 ? (
                <p className="text-sm text-muted-foreground">
                  Expires in {formatTime(countdown)}
                </p>
              ) : canResend ? (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="p-0 h-auto text-sm"
                  onClick={handleResendOtp}
                  disabled={registerState?.sendOtp?.loading}
                >
                  {registerState?.sendOtp?.loading
                    ? "Sending..."
                    : "Resend OTP"}
                </Button>
              ) : (
                <p className="text-sm text-red-500">OTP expired</p>
              )}
            </div>
          </div>
        </div>
      )}

      <Button
        className="w-full text-base font-medium"
        variant="outline"
        type="submit"
        size="lg"
        disabled={
          registerState?.sendOtp?.loading || registerState?.verifyOtp?.loading
        }
        onClick={showOtpField ? handleVerifyOtp : handleSendOtp}
      >
        <div className="flex items-center gap-2">
          {showOtpField ? (
            <Mail className="w-5 h-5" />
          ) : (
            <User className="w-5 h-5" />
          )}
          <span>
            {registerState?.sendOtp?.loading
              ? "Sending OTP..."
              : registerState?.verifyOtp?.loading
              ? "Verifying..."
              : showOtpField
              ? "Verify OTP"
              : "Create account"}
          </span>
        </div>
      </Button>
    </form>
  );
};

export default RegisterForm;
