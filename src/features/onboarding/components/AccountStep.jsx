import InputField from "@/shared/components/InputField";
import { Button } from "@/shared/ui/button";

const AccountStep = ({ emailFromParam, onNext, register, errors }) => {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-2xl font-extrabold text-foreground tracking-tight mb-1.5">
        Get started.
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed mb-8">
        Connect your store and start taking AI-powered calls.
      </p>

      <div className="flex flex-col gap-4 flex-1 overflow-y-auto min-h-0">
        <InputField
          label="Store Name"
          type="text"
          placeholder="Your Store Name"
          {...register("storeName")}
          error={errors.storeName?.message}
          required
        />

        <InputField
          label="Email"
          type="email"
          placeholder="your@email.com"
          {...register("email")}
          disabled={emailFromParam}
          error={errors.email?.message}
          required
        />
      </div>

      <div className="flex items-center justify-end pt-6 mt-auto border-t border-border">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-full w-11 h-11 text-xl"
          onClick={onNext}
        >
          ›
        </Button>
      </div>
    </div>
  );
};

export default AccountStep;
