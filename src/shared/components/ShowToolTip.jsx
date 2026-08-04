import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

const ShowToolTip = ({
  children,
  tooltipContent = "Copy URL",
  side = "bottom",
  disabled = false, // 👈 stays false by default
}) => {
  if (disabled) {
    // No tooltip, just render children
    return children;
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} className="z-[9999] break-words max-w-xs">
        <span>{tooltipContent}</span>
      </TooltipContent>
    </Tooltip>
  );
};

export default ShowToolTip;
