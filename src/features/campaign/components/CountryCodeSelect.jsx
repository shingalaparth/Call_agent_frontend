import { PhoneInput as ReactPhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { cn } from "@/lib/utils";

export const CountryCodeSelect = ({
  value,
  onChange,
  defaultCountry = "in",
  disabled = false,
  className,
}) => {
  return (
    <div
      className={cn(
        "relative inline-flex items-center",
        "[&_.react-international-phone-input-container]:!flex",
        "[&_.react-international-phone-input-container]:!items-center",
        "[&_.react-international-phone-input]:hidden",
        "[&_.react-international-phone-country-selector-button]:!rounded-lg",
        "[&_.react-international-phone-country-selector-button]:!border",
        "[&_.react-international-phone-country-selector-button]:!border-border",
        "[&_.react-international-phone-country-selector-button]:!bg-card/10",
        "[&_.react-international-phone-country-selector-button:hover]:!bg-accent",
        "[&_.react-international-phone-country-selector-button]:!px-3",
        "[&_.react-international-phone-country-selector-button]:!text-foreground",
        "[&_.react-international-phone-country-selector-button:focus]:!border-ring",
        "[&_.react-international-phone-country-selector-button:focus]:!ring-1",
        "[&_.react-international-phone-country-selector-button:focus]:!ring-ring",
        "[&_.react-international-phone-country-selector-button:focus]:!outline-none",
        // responsive height match with timezone dropdown
        "[&_.react-international-phone-country-selector-button]:!h-8",
        "xs:[&_.react-international-phone-country-selector-button]:!h-9",
        "sm:[&_.react-international-phone-country-selector-button]:!h-10",
        "md:[&_.react-international-phone-country-selector-button]:!h-11",
        className
      )}
    >
      <ReactPhoneInput
        key={value?.iso2 || defaultCountry}
        defaultCountry={value?.iso2 || defaultCountry}
        value={value?.dialCode || ""}
        onChange={(_, { country }) => {
          if (
            country?.iso2 !== value?.iso2 ||
            country?.dialCode !== value?.dialCode?.replace("+", "")
          ) {
            onChange?.(country);
          }
        }}
        disabled={disabled}
        disableCountryGuess
        disableDialCodePrefill
        inputStyle={{ display: "none" }}
        countrySelectorStyleProps={{
          buttonStyle: {
            border: "1px solid var(--border)",
            borderRadius: "8px",
            backgroundColor: "var(--input)",
            padding: "0 8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.5 : 1,
            width: "100%",
          },
          dropdownStyleProps: {
            style: {
              backgroundColor: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              boxShadow:
                "0 4px 8px -1px rgb(0 0 0 / 0.1), 0 2px 4px -1px rgb(0 0 0 / 0.06)",
              zIndex: 50,
              maxHeight: "220px",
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
          "--react-international-phone-focus-border-color": "var(--ring)",
        }}
      />
    </div>
  );
};
