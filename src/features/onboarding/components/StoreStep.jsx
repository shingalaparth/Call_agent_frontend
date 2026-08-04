import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";

const StoreStep = ({ onNext, onBack, register, errors }) => {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-2xl font-extrabold text-foreground tracking-tight mb-1.5">
        Tell your store&apos;s story.
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed mb-8">
        Your AI uses this to introduce your store on every call.
      </p>

      <div className="flex flex-col gap-4 flex-1 overflow-y-auto min-h-0">
        <div className="space-y-2">
          <Label>
            Store description <span className="text-destructive">*</span>
          </Label>
          <textarea
            className="w-full h-[200px] leading-relaxed border border-border rounded-lg px-4 py-3 text-sm bg-background text-foreground placeholder:text-muted-foreground outline-none resize-none focus:border-foreground transition-colors"
            placeholder="e.g. Premium streetwear brand, ships pan-India. Same-day dispatch on orders before 2 PM."
            {...register("trustSignals.valuePropositionOneLiner")}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <InputField
            label="Store rating"
            type="number"
            placeholder="4.5"
            min={0}
            max={5}
            step={0.1}
            {...register("trustSignals.storeRating")}
            error={errors.trustSignals?.storeRating?.message}
          />
          <InputField
            label="Customers"
            type="number"
            placeholder="10000"
            min={0}
            {...register("trustSignals.customersTillDate")}
            error={errors.trustSignals?.customersTillDate?.message}
          />
          <InputField
            label="Orders"
            type="number"
            placeholder="5000"
            min={0}
            {...register("trustSignals.totalOrdersFulfilled")}
            error={errors.trustSignals?.totalOrdersFulfilled?.message}
          />
        </div>
      </div>

      <div className="flex items-center justify-end pt-6 mt-auto border-t border-border">
        <div className="flex items-center gap-3">
          {onBack && (
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-11 h-11 text-xl"
              onClick={onBack}
            >
              ‹
            </Button>
          )}
          <Button
            variant="outline"
            size="icon"
            className="rounded-full w-11 h-11 text-xl"
            onClick={onNext}
          >
            ›
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StoreStep;
