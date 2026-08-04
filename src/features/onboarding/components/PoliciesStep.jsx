import { useTimezone } from "@/features/campaign/hooks/useTimezone";
import CurrencySelect from "@/features/workspace/components/onboarding/CurrencySelect";
import SupportContactStep from "@/features/workspace/components/onboarding/SupportContactStep";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { RotateCcw, Truck } from "lucide-react";
import { Controller } from "react-hook-form";

const YNToggle = ({ value, onChange }) => (
  <div className="flex border border-border rounded-lg overflow-hidden shrink-0">
    <button
      type="button"
      className={`px-3.5 py-1.5 text-xs font-semibold transition-all ${
        value === true
          ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400"
          : "bg-transparent text-muted-foreground hover:bg-muted"
      }`}
      onClick={() => onChange(value === true ? null : true)}
    >
      Yes
    </button>
    <button
      type="button"
      className={`px-3.5 py-1.5 text-xs font-semibold border-l border-border transition-all ${
        value === false
          ? "bg-red-50 text-red-500 dark:bg-red-950 dark:text-red-400"
          : "bg-transparent text-muted-foreground hover:bg-muted"
      }`}
      onClick={() => onChange(value === false ? null : false)}
    >
      No
    </button>
  </div>
);

const SmallInput = ({ placeholder = "0", ...props }) => (
  <input
    type="number"
    placeholder={placeholder}
    className="w-14 border border-border rounded-md text-sm text-center bg-background text-foreground outline-none focus:border-foreground px-2 py-1.5"
    {...props}
  />
);

const PolicyRow = ({ icon: Icon, label, children, last }) => (
  <div className={`flex items-center gap-3 py-2.5 ${last ? "" : "border-b border-border"}`}>
    <Icon className="w-5 h-5 shrink-0 text-muted-foreground" />
    <span className="text-sm font-semibold text-foreground min-w-[80px]">{label}</span>
    {children}
  </div>
);

const PoliciesStep = ({ onNext, onBack, register, control, errors, watch }) => {
  const { timezoneOffsets } = useTimezone();
  const returnsEnabled = watch("policyFramework.returnPolicy.enabled");
  const shippingEnabled = watch("policyFramework.shippingPolicy.enabled");

  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-2xl font-extrabold text-foreground tracking-tight mb-1.5">
        Store policies.
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
        Your AI quotes these when customers ask.
      </p>

      <div className="flex flex-col flex-1 overflow-y-auto min-h-0 gap-1">
        {/* Returns */}
        <PolicyRow icon={RotateCcw} label="Returns">
          <Controller
            name="policyFramework.returnPolicy.enabled"
            control={control}
            render={({ field }) => (
              <YNToggle value={field.value} onChange={field.onChange} />
            )}
          />
          <div className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${returnsEnabled === true ? "max-w-sm opacity-100 flex-1" : "max-w-0 opacity-0"}`}>
            <div className="flex items-center gap-1">
              <SmallInput {...register("policyFramework.returnPolicy.windowDays", { valueAsNumber: true })} />
              <span className="text-xs text-muted-foreground whitespace-nowrap">days</span>
            </div>
            <span className="text-xs text-border">·</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground">fee</span>
              <SmallInput {...register("policyFramework.returnPolicy.processingFee.amount", { valueAsNumber: true })} />
              <span className="text-xs text-muted-foreground">₹</span>
            </div>
            <span className="text-xs text-border">·</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground">refund</span>
              <SmallInput {...register("policyFramework.returnPolicy.refundTimelineDays", { valueAsNumber: true })} />
              <span className="text-xs text-muted-foreground">d</span>
            </div>
          </div>
        </PolicyRow>

        {/* Shipping */}
        <PolicyRow icon={Truck} label="Shipping" last>
          <Controller
            name="policyFramework.shippingPolicy.enabled"
            control={control}
            render={({ field }) => (
              <YNToggle value={field.value} onChange={field.onChange} />
            )}
          />
          <div className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${shippingEnabled === true ? "max-w-sm opacity-100 flex-1" : "max-w-0 opacity-0"}`}>
            <div className="flex items-center gap-1">
              <SmallInput {...register("policyFramework.shippingPolicy.deliveryTimeline.minDays", { valueAsNumber: true })} />
              <span className="text-xs text-muted-foreground">–</span>
              <SmallInput {...register("policyFramework.shippingPolicy.deliveryTimeline.maxDays", { valueAsNumber: true })} />
              <span className="text-xs text-muted-foreground whitespace-nowrap">days</span>
            </div>
            <span className="text-xs text-border">·</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground whitespace-nowrap">free &gt;</span>
              <SmallInput {...register("policyFramework.shippingPolicy.freeShippingMinOrderValue", { valueAsNumber: true })} />
              <span className="text-xs text-muted-foreground">₹</span>
            </div>
          </div>
        </PolicyRow>

        {/* Support contact */}
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold whitespace-nowrap">
            Support contact
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <SupportContactStep
          register={register}
          errors={errors}
        />

        {/* Currency + Timezone */}
        <div className="flex gap-4 mt-3">
          <div className="w-full">
            <CurrencySelect name="currencyCode" control={control} required />
            {errors.currencyCode && (
              <p className="text-destructive text-sm mt-1">{errors.currencyCode.message}</p>
            )}
          </div>

          <div className="w-full space-y-2">
            <Label>
              Timezone <span className="text-destructive">*</span>
            </Label>
            <Controller
              name="timezone"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    {timezoneOffsets.map(({ timezone, offset }) => (
                      <SelectItem key={timezone} value={timezone}>
                        ({offset}) {timezone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.timezone && (
              <p className="text-destructive text-sm">{errors.timezone.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end pt-4 border-t border-border gap-3">
        <Button variant="outline" size="icon" className="rounded-full w-11 h-11 text-xl" onClick={onBack}>
          ‹
        </Button>
        <Button variant="outline" size="icon" className="rounded-full w-11 h-11 text-xl" onClick={onNext}>
          ›
        </Button>
      </div>
    </div>
  );
};

export default PoliciesStep;
