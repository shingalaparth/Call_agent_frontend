import { Label } from "@/shared/ui/label";
import { X } from "lucide-react";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

const isValidEmail = (val) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val.trim());

const EmailTagInput = ({ label, required, emails = [], onChange }) => {
  const [input, setInput] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const inputRef = useRef(null);

  const addEmail = (raw, showError = false) => {
    const val = raw.trim();
    if (!val) return;
    if (emails.includes(val)) {
      toast.error("This email already exists");
      return;
    }
    if (isValidEmail(val)) {
      onChange([...emails, val]);
      setInput("");
      setSelectedIndex(null);
    } else if (showError) {
      toast.error("Please enter a valid email address");
    }
  };

  const removeEmail = (index) => {
    onChange(emails.filter((_, i) => i !== index));
    setSelectedIndex(null);
  };

  const handleChange = (e) => {
    const raw = e.target.value.toLowerCase();
    if (raw.endsWith(",")) {
      addEmail(raw.slice(0, -1), true);
      return;
    }
    setInput(raw.replace(/[^a-z0-9._%+\-@]/g, ""));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      addEmail(input, true);
      return;
    }

    if (e.key === "Backspace" && input === "") {
      if (selectedIndex !== null) {
        removeEmail(selectedIndex);
      } else if (emails.length > 0) {
        setSelectedIndex(emails.length - 1);
      }
      return;
    }

    if (selectedIndex !== null) setSelectedIndex(null);
  };

  const handleBlur = () => {
    if (input) addEmail(input);
    setSelectedIndex(null);
  };

  return (
    <div className="space-y-1.5">
      {label && (
        <Label className="text-sm">
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </Label>
      )}
      <div
        className="flex flex-wrap gap-1.5 min-h-9 w-full rounded-md border border-border bg-background px-3 py-1.5 text-sm cursor-text focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px] transition-all"
        onClick={() => inputRef.current?.focus()}
      >
        {emails.map((email, i) => (
          <span
            key={email}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium transition-colors ${
              selectedIndex === i
                ? "bg-destructive/15 text-destructive ring-1 ring-destructive"
                : "bg-muted text-foreground"
            }`}
          >
            {email}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); removeEmail(i); }}
              className="hover:text-destructive transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder={emails.length === 0 ? "email@example.com" : ""}
          className="flex-1 min-w-24 bg-transparent outline-none placeholder:text-muted-foreground text-sm"
        />
      </div>
      <p className="text-xs text-muted-foreground">Add multiple emails using commas or Enter.</p>
    </div>
  );
};

export default EmailTagInput;
