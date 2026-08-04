import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import LeftPanel from "@/features/onboarding/components/LeftPanel";
import AccountStep from "@/features/onboarding/components/AccountStep";
import StoreStep from "@/features/onboarding/components/StoreStep";
import PoliciesStep from "@/features/onboarding/components/PoliciesStep";
import ReviewStep from "@/features/onboarding/components/ReviewStep";
import { onboardShopifyApi } from "@/features/onboarding/store/shopifyOnboardingSlice";
import { shopifyOnboardingSchema, getStepSchema } from "@/features/onboarding/utils/validation";
import { routes } from "@/app/routes/paths";

const param = (val) => (!val || val === "undefined" ? "" : val);

const PreviewNav = ({ step, setStep, maxStep }) => {
  const labels = ["1 · Account", "2 · Story", "3 · Policies", "4 · Review"];
  return (
    <nav className="flex gap-[6px] bg-card border border-border rounded-full px-[6px] py-[6px] shadow-lg mb-6">
      {labels.map((label, i) => {
        const target = i + 1;
        const reachable = target <= maxStep;
        return (
          <button
            key={i}
            type="button"
            disabled={!reachable}
            onClick={() => reachable && setStep(target)}
            className={`px-[18px] py-2 rounded-full text-[13.5px] font-semibold transition-all ${
              step === target
                ? "bg-foreground text-background"
                : reachable
                  ? "bg-transparent text-muted-foreground hover:text-foreground"
                  : "bg-transparent text-muted-foreground/30 cursor-not-allowed"
            }`}
          >
            {label}
          </button>
        );
      })}
    </nav>
  );
};

const ShopifyOnboardingPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const shop          = param(searchParams.get("shop"));
  const storeNameP    = param(searchParams.get("storeName"));
  const emailP        = param(searchParams.get("email"));
  const currencyP     = param(searchParams.get("currencyCode")) || "INR";
  const supportEmailP = param(searchParams.get("supportEmail"));
  const accessP       = param(searchParams.get("access"));

  const [step, setStep] = useState(1);
  const [maxStep, setMaxStep] = useState(1);
  const [isLaunching, setIsLaunching] = useState(false);

  const { register, control, getValues, watch, formState: { errors } } = useForm({
    resolver: zodResolver(shopifyOnboardingSchema),
    defaultValues: {
      storeName: storeNameP,
      email: emailP,
      currencyCode: currencyP,
      timezone: "Asia/Kolkata",
      supportContacts: {
        phoneNumber: "",
        email: supportEmailP,
      },
      trustSignals: {
        valuePropositionOneLiner: "",
        storeRating: "",
        customersTillDate: "",
        totalOrdersFulfilled: "",
      },
      policyFramework: {
        returnPolicy: {
          enabled: null,
          windowDays: 30,
          processingFee: { amount: 0 },
          refundTimelineDays: 7,
        },
        shippingPolicy: {
          enabled: null,
          deliveryTimeline: { minDays: 3, maxDays: 7 },
          freeShippingMinOrderValue: 499,
        },
      },
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (accessP) localStorage.setItem("accessToken", accessP);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const advanceTo = async (nextStep) => {
    const schema = getStepSchema(step);
    if (schema) {
      const result = schema.safeParse(getValues());
      if (!result.success) {
        toast.error(result.error.issues[0]?.message || "Please fix the errors before continuing.");
        return;
      }
    }

    setStep(nextStep);
    setMaxStep((prev) => Math.max(prev, nextStep));
  };

  const handleLaunch = async () => {
    if (isLaunching) return;
    setIsLaunching(true);
    try {
      const v = getValues();
      const ts = v.trustSignals ?? {};
      const rp = v.policyFramework?.returnPolicy ?? {};
      const sp = v.policyFramework?.shippingPolicy ?? {};

      const payload = {
        name: v.storeName || shop,
        email: v.email,
        currencyCode: v.currencyCode,
        timezone: v.timezone,
        supportContacts: v.supportContacts,
        trustSignals: {
          valuePropositionOneLiner: ts.valuePropositionOneLiner,
          storeRating: Number(ts.storeRating) || 0,
          customersTillDate: Number(ts.customersTillDate) || 0,
          totalOrdersFulfilled: Number(ts.totalOrdersFulfilled) || 0,
        },
        policyFramework: {
          returnPolicy: {
            windowDays: rp.windowDays ?? 0,
            processingFee: { amount: rp.processingFee?.amount ?? 0 },
            refundTimelineDays: rp.refundTimelineDays ?? 0,
          },
          shippingPolicy: {
            deliveryTimeline: {
              minDays: sp.deliveryTimeline?.minDays ?? 1,
              maxDays: sp.deliveryTimeline?.maxDays ?? 7,
            },
            freeShippingMinOrderValue: sp.freeShippingMinOrderValue ?? 0,
          },
        },
      };

      const res = await dispatch(onboardShopifyApi(payload));
      const { token, organization, workspace } = res?.data?.data ?? {};
      if (token) {
        localStorage.setItem("accessToken", token);
        localStorage.setItem("organization", organization?._id);
        localStorage.setItem("workspace", workspace?._id);
        navigate(routes.wk.index);
      }
    } catch {
      // error toast handled by onboardShopifyApi
    } finally {
      setIsLaunching(false);
    }
  };

  const formValues = watch();

  return (
    <div className="h-screen flex flex-col items-center justify-center p-6 bg-background">
      <PreviewNav step={step} setStep={setStep} maxStep={maxStep} />

      <div className="flex w-full max-w-[960px] min-h-[600px] md:h-[680px] bg-card rounded-2xl overflow-hidden shadow-xl">
        <LeftPanel step={step} shop={formValues.shopDomain || shop} />
        <section className="flex-1 p-10 flex flex-col bg-card overflow-hidden">
          {step === 1 && (
            <AccountStep
              emailFromParam={!!emailP}
              onNext={() => advanceTo(2)}
              register={register}
              errors={errors}
            />
          )}
          {step === 2 && (
            <StoreStep
              onNext={() => advanceTo(3)}
              onBack={() => setStep(1)}
              register={register}
              errors={errors}
            />
          )}
          {step === 3 && (
            <PoliciesStep
              onNext={() => advanceTo(4)}
              onBack={() => setStep(2)}
              register={register}
              control={control}
              errors={errors}
              watch={watch}
            />
          )}
          {step === 4 && (
            <ReviewStep
              formValues={formValues}
              shop={shop}
              onLaunch={handleLaunch}
              isLaunching={isLaunching}
              onEdit={setStep}
            />
          )}
        </section>
      </div>
    </div>
  );
};

export default ShopifyOnboardingPage;
