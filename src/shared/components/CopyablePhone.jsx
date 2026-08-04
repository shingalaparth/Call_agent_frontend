import { useState } from "react";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import { Copy, Check } from "lucide-react";

const CopyablePhone = ({ value }) => {
  const [copied, setCopied] = useState(false);

  if (!value) return <span>-</span>;

  const handleCopy = async (e) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="flex items-center gap-1">
      {/* Phone number */}
      <span className="font-mono">{value}</span>

      {/* Copy button – appears only on hover */}
      <ShowToolTip tooltipContent={copied ? "Copied!" : "Copy number"}>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCopy}
          aria-label="Copy phone number"
          className="
            h-6 w-6 p-0
            opacity-0
            hover:opacity-100
            transition-opacity
          "
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-500" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
          )}
        </Button>
      </ShowToolTip>
    </div>
  );
};

export default CopyablePhone;
