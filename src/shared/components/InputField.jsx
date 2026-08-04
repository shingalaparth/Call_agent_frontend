import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/lib/utils";

const InputField = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  disabled,
  error,
  required = false,
  className = "",
  ...props
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <Label className="text-sm sm:text-base">
          {label}{" "}
          {required && (
            <>
              <span aria-hidden="true" className="text-destructive">
                *
              </span>
            </>
          )}
        </Label>
      )}
      <Input
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={cn(
          "w-full border-border placeholder:text-muted-foreground focus:border-ring",
          error ? "border-destructive" : "border-border",
          className
        )}
        required={required}
        {...props}
      />
      {error && <p className="text-destructive text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
