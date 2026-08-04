import { CountryCodeSelect } from "@/features/campaign/components/CountryCodeSelect";
import {
  initiateWhatsappNumberAPI,
  verifyWhatsappNumberAPI,
} from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import { CODE_METHODS, STEP_DOTS, STEPS } from "@/features/whatsappNumbers/utils/constants";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { CheckCircle, Phone } from "lucide-react";
import { useState } from "react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

const AddWhatsAppNumberModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const { initiateNumber, verifyNumber } = useSelector((s) => s.whatsappNumbers);

  const [step, setStep] = useState(STEPS.PHONE);
  const [registrationId, setRegistrationId] = useState(null);

  const [country, setCountry] = useState({ iso2: "in", dialCode: "91" });
  const [phoneNumber, setPhoneNumber] = useState("");

  const [verifiedName, setVerifiedName] = useState("");
  const [codeMethod, setCodeMethod] = useState("SMS");
  const [otp, setOtp] = useState("");

  const handleClose = () => {
    setStep(STEPS.PHONE);
    setRegistrationId(null);
    setCountry({ iso2: "in", dialCode: "91" });
    setPhoneNumber("");
    setVerifiedName("");
    setCodeMethod("SMS");
    setOtp("");
    onClose();
  };

  const handleSendCode = async () => {
    if (!phoneNumber.trim() || !verifiedName.trim()) return;
    try {
      const response = await dispatch(
        initiateWhatsappNumberAPI({
          cc: country.dialCode,
          phone_number: phoneNumber.trim(),
          verified_name: verifiedName.trim(),
          code_method: codeMethod,
          language: "en",
        }),
      );
      const id = response?.data?.data?._id;
      if (id) {
        setRegistrationId(id);
        setStep(STEPS.OTP);
      }
    } catch {
      // error toasted inside the thunk
    }
  };

  const handleVerify = async () => {
    if (!otp.trim() || !registrationId) return;
    try {
      await dispatch(verifyWhatsappNumberAPI(registrationId, { code: otp.trim() }));
      setStep(STEPS.SUCCESS);
    } catch {
      // error toasted inside the thunk
    }
  };

  const canSend = phoneNumber.trim().length >= 10 && phoneNumber.trim().length <= 15 && verifiedName.trim().length >= 1;
  const isOtpValid = otp.trim().length >= 1;
  const displayPhone = `+${country.dialCode} ${phoneNumber}`;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" />
            Add Phone Number
          </DialogTitle>
        </DialogHeader>

        {/* Step dots */}
        <div className="flex items-center gap-2 mb-2">
          {STEP_DOTS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  step === s
                    ? "w-8 bg-primary"
                    : STEP_DOTS.indexOf(step) > i
                    ? "w-2 bg-primary/60"
                    : "w-2 bg-border"
                }`}
              />
            </div>
          ))}
          <span className="text-xs text-muted-foreground ml-1">
            {step === STEPS.PHONE && "Phone Number"}
            {step === STEPS.OTP && "Verify Code"}
            {step === STEPS.SUCCESS && "Done"}
          </span>
        </div>

        {/* STEP 1: Phone details */}
        {step === STEPS.PHONE && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter your WhatsApp Business phone number details. A verification
              code will be sent to confirm ownership.
            </p>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <div className="flex gap-2">
                <CountryCodeSelect
                  value={country}
                  onChange={(c) => setCountry({ iso2: c.iso2, dialCode: c.dialCode })}
                  defaultCountry="in"
                />
                <Input
                  className="flex-1 h-8 xs:h-9 sm:h-10 md:h-11"
                  placeholder="Phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                  inputMode="tel"
                  maxLength={15}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Business Display Name <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="e.g. Acme Corp Support"
                value={verifiedName}
                onChange={(e) => setVerifiedName(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                This name appears to customers in WhatsApp
              </p>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Verification Method <span className="text-destructive">*</span>
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {CODE_METHODS.map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCodeMethod(value)}
                    className={`flex items-center justify-center gap-2 h-11 rounded-lg border text-sm font-medium transition-all ${
                      codeMethod === value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <Button
              className="w-full"
              onClick={handleSendCode}
              disabled={!canSend || initiateNumber.loading}
            >
              {initiateNumber.loading && (
                <FiLoader className="animate-spin mr-2 h-4 w-4" />
              )}
              Send Verification Code →
            </Button>
          </div>
        )}

        {/* STEP 2: OTP */}
        {step === STEPS.OTP && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter the verification code sent to{" "}
              <span className="font-semibold text-foreground font-mono">
                {displayPhone}
              </span>{" "}
              via {codeMethod === "SMS" ? "SMS" : "Voice Call"}.
            </p>

            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Verification Code <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="Enter code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                maxLength={8}
                className="text-center text-lg font-mono tracking-widest"
                autoFocus
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setStep(STEPS.PHONE)}
                disabled={verifyNumber.loading}
              >
                Back
              </Button>
              <Button
                className="flex-1"
                onClick={handleVerify}
                disabled={!isOtpValid || verifyNumber.loading}
              >
                {verifyNumber.loading && (
                  <FiLoader className="animate-spin mr-2 h-4 w-4" />
                )}
                Verify & Register
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Success */}
        {step === STEPS.SUCCESS && (
          <div className="flex flex-col items-center justify-center py-6 gap-4 text-center">
            <div className="bg-green-500/10 rounded-full p-4">
              <CheckCircle className="h-10 w-10 text-green-500" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-base">
                Number Registered!
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                <span className="font-mono">{displayPhone}</span> has been successfully
                added to your WhatsApp Business account.
              </p>
            </div>
            <Button className="w-full" onClick={handleClose}>
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AddWhatsAppNumberModal;
