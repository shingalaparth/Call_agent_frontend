import { onboardShopify } from "@/features/workspace/store/workspaceSlice";
import { onboardShopifySchema } from "@/features/workspace/utils/validation";
import BasicDetailsStep from "@/features/workspace/components/onboarding/BasicDetailsStep";
import SupportContactStep from "@/features/workspace/components/onboarding/SupportContactStep";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import { Switch } from "@/shared/ui/switch";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Headphones,
  Loader2,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

const STEPS = [
  {
    id: 0,
    title: "Store Basics",
    description: "Essential information about your business",
    icon: Building2,
  },
  {
    id: 1,
    title: "Support Contact",
    description: "How customers can reach you",
    icon: Headphones,
  },
  {
    id: 2,
    title: "Trust Signals",
    description: "Establish credibility using AI",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Store Policies",
    description: "Define your return and shipping rules",
    icon: ScrollText,
  },
];

const defaultValues = {
  name: "",
  currencyCode: "INR",
  timezone: "Asia/Kolkata",
  supportContacts: {
    phoneNumber: "",
    email: "",
  },
  trustSignals: {
    valuePropositionOneLiner: "",
    customersTillDate: 0,
    totalOrdersFulfilled: 0,
    storeRating: 0,
  },
  policyFramework: {
    returnPolicy: {
      windowDays: 30,
      processingFee: { amount: 0 },
      refundTimelineDays: 7,
    },
    shippingPolicy: {
      deliveryTimeline: { minDays: 3, maxDays: 7 },
      freeShippingMinOrderValue: 0,
    },
    codPolicy: {
      enabled: true,
      additionalFee: { amount: 0 },
    },
  },
};

const ShopifyOnboardingForm = ({ onBack, onClose }) => {
  const dispatch = useDispatch();
  const [currentStep, setCurrentStep] = useState(0);
  const [canSubmit, setCanSubmit] = useState(false);

  const { onboardShopify: onboardState } = useSelector(
    (state) => state.workspace,
  );
  const isLoading = onboardState.loading;
  const [returnPolicyEnabled, setReturnPolicyEnabled] = useState(false);
  const [shippingPolicyEnabled, setShippingPolicyEnabled] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(onboardShopifySchema),
    defaultValues: defaultValues,
    mode: "onChange",
  });

  const handleNext = async () => {
    let fieldsToValidate = [];
    if (currentStep === 0) {
      fieldsToValidate = ["name", "currencyCode", "timezone"];
    } else if (currentStep === 1) {
      fieldsToValidate = [
        "supportContacts.phoneNumber",
        "supportContacts.email",
      ];
    } else if (currentStep === 2) {
      fieldsToValidate = [
        "trustSignals.valuePropositionOneLiner",
        "trustSignals.customersTillDate",
        "trustSignals.totalOrdersFulfilled",
        "trustSignals.storeRating",
      ];
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setCanSubmit(false);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep === 0) {
      onBack();
    } else {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data) => {
    if (currentStep !== STEPS.length - 1 || !canSubmit) return;

    const payload = {
      ...data,
      policyFramework: {
        ...data.policyFramework,
        // Only include policies if they are enabled
        returnPolicy: returnPolicyEnabled
          ? data.policyFramework.returnPolicy
          : undefined,
        shippingPolicy: shippingPolicyEnabled
          ? data.policyFramework.shippingPolicy
          : undefined,
      },
    };

    try {
      const result = await dispatch(onboardShopify(payload));
      if (result && !result.error) {
        onClose();
      }
    } catch (error) {
      console.error("Failed to onboard shopify store:", error);
    }
  };

  const CurrentIcon = STEPS[currentStep].icon;
  const codEnabled = watch("policyFramework.codPolicy.enabled");

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      {/* Header & Stepper */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <CurrentIcon className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              {STEPS[currentStep].title}
            </h2>
            <p className="text-sm text-muted-foreground">
              {STEPS[currentStep].description}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-in-out"
            style={{
              width: `${((currentStep + 1) / STEPS.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <Separator />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Step 0: Basics */}
        {currentStep === 0 && (
          <BasicDetailsStep
            control={control}
            register={register}
            errors={errors}
          />
        )}

        {/* Step 1: Support */}
        {currentStep === 1 && (
          <SupportContactStep register={register} errors={errors} />
        )}

        {/* Step 2: Trust Signals */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <InputField
              label="Description"
              placeholder="Write you store Description"
              {...register("trustSignals.valuePropositionOneLiner")}
              error={errors.trustSignals?.valuePropositionOneLiner?.message}
              required
            />

            <Separator />
            <h3 className="text-sm font-medium">
              Optional Credibility Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InputField
                label="Store Rating (0-5)"
                type="number"
                min="0"
                max="5"
                step="0.1"
                {...register("trustSignals.storeRating", {
                  valueAsNumber: true,
                })}
                error={errors.trustSignals?.storeRating?.message}
              />
              <InputField
                label="Customers Till Date"
                type="number"
                min="0"
                {...register("trustSignals.customersTillDate", {
                  valueAsNumber: true,
                })}
                error={errors.trustSignals?.customersTillDate?.message}
              />
              <InputField
                label="Orders Fulfilled"
                type="number"
                min="0"
                {...register("trustSignals.totalOrdersFulfilled", {
                  valueAsNumber: true,
                })}
                error={errors.trustSignals?.totalOrdersFulfilled?.message}
              />
            </div>
          </div>
        )}

        {/* Step 3: Policies */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Return Policy */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">Return Policy</CardTitle>
                  <CardDescription>
                    Configure how returns are handled
                  </CardDescription>
                </div>
                <Switch
                  checked={returnPolicyEnabled}
                  onCheckedChange={setReturnPolicyEnabled}
                />
              </CardHeader>
              {returnPolicyEnabled && (
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <InputField
                    label="Return Window (Days)"
                    type="number"
                    min="0"
                    {...register("policyFramework.returnPolicy.windowDays", {
                      valueAsNumber: true,
                    })}
                    error={
                      errors.policyFramework?.returnPolicy?.windowDays?.message
                    }
                  />
                  <InputField
                    label="Processing Fee"
                    type="number"
                    min="0"
                    {...register(
                      "policyFramework.returnPolicy.processingFee.amount",
                      { valueAsNumber: true },
                    )}
                    error={
                      errors.policyFramework?.returnPolicy?.processingFee
                        ?.amount?.message
                    }
                  />
                  <InputField
                    label="Refund Timeline (Days)"
                    type="number"
                    min="0"
                    {...register(
                      "policyFramework.returnPolicy.refundTimelineDays",
                      {
                        valueAsNumber: true,
                      },
                    )}
                    error={
                      errors.policyFramework?.returnPolicy?.refundTimelineDays
                        ?.message
                    }
                  />
                </CardContent>
              )}
            </Card>

            {/* Shipping Policy */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">Shipping Policy</CardTitle>
                  <CardDescription>
                    Delivery timelines and costs
                  </CardDescription>
                </div>
                <Switch
                  checked={shippingPolicyEnabled}
                  onCheckedChange={setShippingPolicyEnabled}
                />
              </CardHeader>
              {shippingPolicyEnabled && (
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <InputField
                    label="Min Delivery Days"
                    type="number"
                    min="0"
                    {...register(
                      "policyFramework.shippingPolicy.deliveryTimeline.minDays",
                      { valueAsNumber: true },
                    )}
                    error={
                      errors.policyFramework?.shippingPolicy?.deliveryTimeline
                        ?.minDays?.message
                    }
                  />
                  <InputField
                    label="Max Delivery Days"
                    type="number"
                    min="0"
                    {...register(
                      "policyFramework.shippingPolicy.deliveryTimeline.maxDays",
                      { valueAsNumber: true },
                    )}
                    error={
                      errors.policyFramework?.shippingPolicy?.deliveryTimeline
                        ?.maxDays?.message
                    }
                  />
                  <InputField
                    label="Free Shipping Min Order"
                    type="number"
                    min="0"
                    {...register(
                      "policyFramework.shippingPolicy.freeShippingMinOrderValue",
                      { valueAsNumber: true },
                    )}
                    error={
                      errors.policyFramework?.shippingPolicy
                        ?.freeShippingMinOrderValue?.message
                    }
                  />
                </CardContent>
              )}
            </Card>

            {/* COD Policy */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">
                    Cash on Delivery (COD)
                  </CardTitle>
                  <CardDescription>
                    Enable or disable COD payments
                  </CardDescription>
                </div>
                <Controller
                  name="policyFramework.codPolicy.enabled"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </CardHeader>
              {codEnabled && (
                <CardContent>
                  <InputField
                    label="Additional Fee for COD"
                    type="number"
                    min="0"
                    {...register(
                      "policyFramework.codPolicy.additionalFee.amount",
                      { valueAsNumber: true },
                    )}
                    error={
                      errors.policyFramework?.codPolicy?.additionalFee?.amount
                        ?.message
                    }
                  />
                </CardContent>
              )}
            </Card>
          </div>
        )}

        {/* Navigation Actions */}
        <div className="flex justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrev}
            disabled={isLoading}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {currentStep < STEPS.length - 1 ? (
            <Button type="button" onClick={handleNext}>
              Next Step
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              onClick={() => setCanSubmit(true)}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Workspace"
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ShopifyOnboardingForm;
