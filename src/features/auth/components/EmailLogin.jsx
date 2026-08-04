import { sendOtpAPI, verifyOtpAPI } from "@/features/auth/store/authSlice";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";

const defaultValues = {
  email: "",
  otp: "",
};

const schema = z.object({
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

const EmailLogin = () => {
  const dispatch = useDispatch();
  const { emailLogin } = useSelector((state) => state?.auth || {});

  const [showOtpField, setShowOtpField] = useState(false);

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

  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && showOtpField) {
      setCanResend(true);
    }
  }, [countdown, showOtpField]);

  // Format countdown to MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleSendOtp = handleSubmit((data) => {
    if (emailLogin?.sendOtp?.loading) return;

    dispatch(sendOtpAPI(data.email)).then((res) => {
      if (!res?.error) {
        setShowOtpField(true);
        setCountdown(300); // 5 minutes in seconds
        setCanResend(false);
      }
    });
  });

  const handleVerifyOtp = handleSubmit((data) => {
    if (emailLogin?.verifyOtp?.loading) return;

    dispatch(verifyOtpAPI(data.email, data.otp)).then((res) => {
      if (!res?.error && res?.data?.data) {
        window.location.replace(`/?access=${res.data.data}`);
      }
    });
  });

  const resetEmailLogin = () => {
    setShowOtpField(false);
    resetField("otp");
    setCountdown(0);
    setCanResend(false);
  };

  const handleResendOtp = () => {
    if (!canResend || emailLogin?.sendOtp?.loading) return;

    dispatch(sendOtpAPI(email)).then((res) => {
      if (!res?.error) {
        setCountdown(300); // Reset to 5 minutes
        setCanResend(false);
        resetField("otp"); // Clear OTP field
      }
    });
  };

  return (
    <form className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <InputField
              type="email"
              placeholder="Enter your email"
              disabled={showOtpField || emailLogin?.sendOtp?.loading}
              {...register("email")}
              error={errors.email?.message}
            />
          </div>
          {showOtpField && (
            <Button
              onClick={resetEmailLogin}
              variant="outline"
              size="sm"
              type="button"
            >
              <Edit className="w-4 h-4" />
            </Button>
          )}
        </div>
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
                  disabled={emailLogin?.sendOtp?.loading}
                >
                  {emailLogin?.sendOtp?.loading ? "Sending..." : "Resend OTP"}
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
          emailLogin?.sendOtp?.loading || emailLogin?.verifyOtp?.loading
        }
        onClick={showOtpField ? handleVerifyOtp : handleSendOtp}
      >
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5" />
          <span>
            {emailLogin?.sendOtp?.loading
              ? "Sending OTP..."
              : emailLogin?.verifyOtp?.loading
              ? "Verifying..."
              : showOtpField
              ? "Verify OTP"
              : "Continue with Email"}
          </span>
        </div>
      </Button>
    </form>
  );
};

export default EmailLogin;
