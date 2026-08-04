import { PhoneInput as ReactPhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { cn } from "@/lib/utils";
import { isPhoneValid } from "@/shared/utils/phoneValidation";
import { useState, useRef } from "react";

const PhoneInput = ({
  value,
  className,
  inputClassName,
  onChange,
  placeholder = "Enter phone number",
  defaultCountry = "in",
  disabled = false,
  onValidationChange,
  showValidation = false,
  validationMessage = "Invalid phone number",
  ...props
}) => {
  const [isValid, setIsValid] = useState(true);
  const lastCountryIso2Ref = useRef(defaultCountry);

  const handleChange = (newValue, { country }) => {
    lastCountryIso2Ref.current = country?.iso2 || lastCountryIso2Ref.current;

    const dial = country?.dialCode || "";
    let formattedValue = newValue;
    if (newValue?.startsWith("+")) {
      formattedValue = newValue;
    } else if (dial && newValue?.startsWith(dial)) {
      formattedValue = `+${newValue}`;
    } else if (dial && newValue) {
      formattedValue = `+${dial}${newValue}`;
    }

    onChange?.(formattedValue);

    if (onValidationChange) {
      const region =
        country?.iso2 || lastCountryIso2Ref.current || defaultCountry;
      const valid = formattedValue
        ? isPhoneValid(formattedValue, region)
        : true;
      setIsValid(valid);
      onValidationChange(valid);
    }
  };
  return (
    <div
      className={cn(
        "relative",
        "[&_.react-international-phone-input-container]:flex",
        "[&_.react-international-phone-input-container]:items-stretch",
        "[&_.react-international-phone-country-selector-button:hover]:bg-accent",
        "[&_.react-international-phone-input:focus]:border-ring",
        "[&_.react-international-phone-input:focus]:ring-1",
        "[&_.react-international-phone-input:focus]:ring-ring",
        "[&_.react-international-phone-country-selector-button:focus]:border-ring",
        "[&_.react-international-phone-country-selector-button:focus]:ring-1",
        "[&_.react-international-phone-country-selector-button:focus]:ring-ring",
        "[&_.react-international-phone-country-selector-button:focus]:outline-none",
        className,
      )}
    >
      <ReactPhoneInput
        value={value}
        onChange={handleChange}
        disableCountryGuess={true}
        defaultCountry={defaultCountry}
        disabled={disabled}
        placeholder={placeholder}
        inputProps={{
          "aria-invalid": showValidation && !!value && !isValid,
          inputMode: "tel",
          autoComplete: "tel",
        }}
        inputStyle={{
          width: "100%",
          height: "50px",
          lineHeight: "50px",
          padding: "0 12px",
          backgroundColor: "var(--input)",
          border: "1px solid var(--border)",
          borderLeft: "none",
          borderRadius: "0 8px 8px 0",
          color: "var(--foreground)",
          fontSize: "14px",
          outline: "none",
          transition: "all 0.2s ease",
          boxSizing: "border-box",
          fontFamily: "inherit",
        }}
        disableDialCodePrefill={true}
        inputClassName={cn(
          "focus:border-ring focus:ring-1 focus:ring-ring placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          inputClassName,
        )}
        countrySelectorStyleProps={{
          buttonStyle: {
            height: "50px",
            minHeight: "50px",
            border: "1px solid var(--border)",
            borderRight: "none",
            borderRadius: "8px 0 0 8px",
            backgroundColor: "var(--input)",
            padding: "0 8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
            boxSizing: "border-box",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.5 : 1,
          },
          dropdownStyleProps: {
            style: {
              backgroundColor: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              boxShadow:
                "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -1px rgb(0 0 0 / 0.06)",
              zIndex: 50,
              maxHeight: "200px",
              overflowY: "auto",
            },
          },
        }}
        style={{
          "--react-international-phone-border-radius": "8px",
          "--react-international-phone-border-color": "var(--border)",
          "--react-international-phone-background-color": "var(--input)",
          "--react-international-phone-text-color": "var(--foreground)",
          "--react-international-phone-selected-dropdown-item-background-color":
            "var(--accent)",
          "--react-international-phone-dropdown-item-background-color-hover":
            "var(--accent)",
          "--react-international-phone-dropdown-background-color":
            "var(--popover)",
          "--react-international-phone-country-selector-background-color-hover":
            "var(--accent)",
          "--react-international-phone-height": "50px",
          "--react-international-phone-focus-border-color": "var(--ring)",
        }}
        {...props}
      />
      {showValidation && value && !isValid && (
        <div className="mt-1 text-sm text-red-500">{validationMessage}</div>
      )}
    </div>
  );
};

PhoneInput.displayName = "PhoneInput";

export { PhoneInput };
