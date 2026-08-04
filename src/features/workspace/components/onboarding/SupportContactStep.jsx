import InputField from "@/shared/components/InputField";

const SupportContactStep = ({
  register,
  errors,
  data = {},
  onChange,
  emailRequired = false,
}) => {
  const stripNonPhone = (val) => val.replace(/\D/g, "");

  const phoneProps = onChange
    ? { value: data.phoneNumber ?? "", onChange: (e) => onChange("phoneNumber", stripNonPhone(e.target.value)) }
    : (() => {
        const registered = register?.("supportContacts.phoneNumber") ?? {};
        return {
          ...registered,
          onChange: (e) => {
            e.target.value = stripNonPhone(e.target.value);
            return registered.onChange?.(e);
          },
        };
      })();

  const emailProps = onChange
    ? { value: data.email ?? "", onChange: (e) => onChange("email", e.target.value) }
    : register?.("supportContacts.email") ?? {};

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="space-y-1.5">
        <InputField
          label="Support Phone"
          placeholder="91 **** 43210"
          {...phoneProps}
          error={errors?.supportContacts?.phoneNumber?.message}
          required
        />
        <p className="text-xs text-muted-foreground">
          AI will share this if customer wants human help
        </p>
      </div>

      <InputField
        label="Support Email"
        placeholder="support@yourstore.com"
        {...emailProps}
        error={errors?.supportContacts?.email?.message}
        required={emailRequired}
      />
    </div>
  );
};

export default SupportContactStep;
