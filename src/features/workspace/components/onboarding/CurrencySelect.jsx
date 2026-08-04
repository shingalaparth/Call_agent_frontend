import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Label } from "@/shared/ui/label";
import { Controller } from "react-hook-form";

const CURRENCIES = [
  { value: "INR", label: "🇮🇳 INR - Indian Rupee" },
  { value: "USD", label: "🇺🇸 USD - US Dollar" },
  { value: "EUR", label: "🇪🇺 EUR - Euro" },
  { value: "GBP", label: "🇬🇧 GBP - British Pound" },
  { value: "AED", label: "🇦🇪 AED - UAE Dirham" },
];

const CurrencySelect = ({ control, name, label, required }) => {
  return (
    <div className="space-y-2">
      <Label>
        {label || "Currency"}{required && <span className="text-destructive"> *</span>}
      </Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((currency) => (
                <SelectItem key={currency.value} value={currency.value}>
                  {currency.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
};

export default CurrencySelect;
