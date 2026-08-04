import { onboardWorkspace } from "@/features/workspace/store/workspaceSlice";
import { onboardWorkspaceSchema } from "@/features/workspace/utils/validation";
import BasicDetailsStep from "@/features/workspace/components/onboarding/BasicDetailsStep";
import SupportContactStep from "@/features/workspace/components/onboarding/SupportContactStep";
import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { Separator } from "@/shared/ui/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Headphones,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

const STEPS = [
  {
    id: 0,
    title: "Store Basics",
    description: "Essential information about your workspace",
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
    description: "Build confidence with your audience",
    icon: ShieldCheck,
  },
];

const WorkspaceOnboardingForm = ({ onBack, onClose, variant = "school" }) => {
  const dispatch = useDispatch();
  const [currentStep, setCurrentStep] = useState(0);
  const [canSubmit, setCanSubmit] = useState(false);

  const isLoading = useSelector(
    (state) => state.workspace.onboardWorkspace.loading,
  );

  const {
    register,
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(onboardWorkspaceSchema),
    defaultValues: {
      name: "",
      currencyCode: "INR",
      timezone: "Asia/Kolkata",
      supportContacts: {
        phoneNumber: "",
        email: "",
      },
      trustSignals: {
        valuePropositionOneLiner: "",
      },
    },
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

    try {
      const result = await dispatch(onboardWorkspace(data, variant));
      if (result && !result.error) {
        onClose();
      }
    } catch (error) {
      console.error("Failed to onboard workspace:", error);
    }
  };

  const CurrentIcon = STEPS[currentStep].icon;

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

export default WorkspaceOnboardingForm;
