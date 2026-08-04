import InputField from "@/shared/components/InputField";
import CurrencySelect from "./CurrencySelect";
import TimezoneSelect from "./TimezoneSelect";

const BasicDetailsStep = ({ control, register, errors }) => {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <InputField
        label="Store Name"
        placeholder="Enter store name"
        {...register("name")}
        error={errors.name?.message}
        required
      />

      <div className="flex gap-4">
        <div className="w-full">
          <CurrencySelect
            control={control}
            name="currencyCode"
            label="Currency"
          />
          {errors.currencyCode && (
            <p className="text-sm text-destructive mt-1">
              {errors.currencyCode.message}
            </p>
          )}
        </div>

        <div className="w-full">
          <TimezoneSelect control={control} name="timezone" label="Timezone" />
          {errors.timezone && (
            <p className="text-sm text-destructive mt-1">
              {errors.timezone.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BasicDetailsStep;
