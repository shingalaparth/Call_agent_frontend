import { FaDownload } from "react-icons/fa";
import { Loader } from "lucide-react";
import { Button } from "@/shared/ui/button";
import ShowToolTip from "@/shared/components/ShowToolTip";

/**
 * Reusable CSV Export Button Component
 * Displays loading state with spinner and provides consistent UX across all export operations
 */
const CSVExportButton = ({
  onClick,
  disabled = false,
  isLoading = false,
  className = "",
  showIcon = true,
  icon: CustomIcon = null,
  ...props
}) => {
  const IconComponent = CustomIcon || FaDownload;

  return (
    <ShowToolTip tooltipContent="Export Csv">
      <Button
        onClick={onClick}
        disabled={disabled || isLoading}
        variant="outline"
        className={className}
        type="button"
        aria-busy={isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader className="h-4 w-4 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            {showIcon && (
              <IconComponent className="h-4 w-4" aria-hidden="true" />
            )}
          </>
        )}
      </Button>
    </ShowToolTip>
  );
};

export default CSVExportButton;
