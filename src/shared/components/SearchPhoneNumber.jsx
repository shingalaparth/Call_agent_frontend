import { Input } from "@/shared/ui/input";
import { Search, X } from "lucide-react";

const SearchPhoneNumber = ({
  value,
  onChange,
  placeholder = "Search by phone number...",
}) => {
  const handleChange = (e) => {
    onChange(e.target.value.replace(/\D/g, ""));
  };

  return (
    <div className="relative w-full sm:w-72">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-3.5 w-3.5" />
      <Input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="pl-8 pr-7 h-8 text-sm"
        inputMode="tel"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

export default SearchPhoneNumber;
