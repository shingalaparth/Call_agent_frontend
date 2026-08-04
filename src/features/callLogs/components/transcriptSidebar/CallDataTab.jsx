import { routes } from "@/app/routes/paths";
import ValueViewerModal from "@/features/callLogs/components/transcriptSidebar/ValueViewerModal";
import { DEFAULT_STRUCTURED_DATA } from "@/features/voiceAssistant/utils/defaultStructuredData";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { ADMIN_ROLES } from "@/shared/constants/roles";
import {
  Database,
  ExternalLink,
  Settings,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";

const ValuePreview = ({ label, value, onView }) => {
  const isObject = typeof value === "object" && value !== null;
  const displayValue = isObject ? JSON.stringify(value) : String(value ?? "-");
  const large = displayValue.length > 80;

  return (
    <ShowToolTip
      side="bottom"
      align="start"
      tooltipContent={large ? "Click to view full details" : displayValue}
    >
      <div
        className={`text-sm text-right truncate max-w-[200px] ${
          large ? "cursor-pointer text-primary underline" : ""
        }`}
        onClick={() => {
          if (large) onView(value, label);
        }}
      >
        {large ? "View details" : displayValue}
      </div>
    </ShowToolTip>
  );
};

const DataSection = ({ title, data, icon: Icon }) => {
  const [jsonModal, setJsonModal] = useState({
    open: false,
    data: null,
    label: "",
  });

  if (!data || Object.keys(data).length === 0) return null;

  const handleRedirection = (numberValue) => {
    if (!numberValue) return;
    window.open(`${routes.wk.userHistory.get(numberValue)}`, "_blank");
  };

  const entries = Object.entries(data);

  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            {title}
          </p>
        </div>
        <div className="rounded-xl border border-border overflow-hidden">
          {entries.map(([key, value], idx) => (
            <div
              key={key}
              className={`flex items-start justify-between gap-4 px-4 py-2.5 ${
                idx !== entries.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <span className="text-sm text-muted-foreground capitalize min-w-0 flex-shrink-0">
                {key.replace(/_/g, " ")}
              </span>
              {key === "number" ? (
                <ShowToolTip
                  side="bottom"
                  align="start"
                  tooltipContent="Click to view phone history"
                >
                  <div
                    className="cursor-pointer text-primary hover:underline flex items-center gap-1 text-sm"
                    onClick={() => handleRedirection(value)}
                  >
                    {value}
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </div>
                </ShowToolTip>
              ) : (
                <ValuePreview
                  label={key}
                  value={value}
                  onView={(val, label) =>
                    setJsonModal({ open: true, data: val, label })
                  }
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <ValueViewerModal
        open={jsonModal.open}
        onOpenChange={setJsonModal}
        data={jsonModal.data}
        label={jsonModal.label}
      />
    </>
  );
};

const CallDataTab = ({
  variableValues,
  structuredData,
  processedData,
  outcome,
}) => {
  const userRole = localStorage.getItem("role");
  const isAdmin = ADMIN_ROLES.includes(userRole);
  const hasVariables = variableValues && Object.keys(variableValues).length > 0;

  const defaultStructuredData = {};
  const otherStructuredData = {};
  const defaultKeys = Object.keys(DEFAULT_STRUCTURED_DATA);

  Object.entries(structuredData || {}).forEach(([key, value]) => {
    if (defaultKeys.includes(key)) {
      defaultStructuredData[key] = value;
    } else {
      otherStructuredData[key] = value;
    }
  });

  const hasOther = Object.keys(otherStructuredData).length > 0;
  const hasDefault = Object.keys(defaultStructuredData).length > 0;

  const hasProcessedData =
    isAdmin && processedData && Object.keys(processedData).length > 0;
  const hasOutcome = isAdmin && outcome && Object.keys(outcome).length > 0;

  if (!hasVariables && !structuredData && !hasProcessedData && !hasOutcome) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <Database className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No call data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {hasProcessedData && (
        <DataSection
          title="Processed Data"
          data={processedData}
          icon={Sparkles}
        />
      )}
      {hasVariables && (
        <DataSection title="Variables" data={variableValues} icon={Settings} />
      )}
      {hasOther && (
        <DataSection
          title="Call Analysis"
          data={otherStructuredData}
          icon={Database}
        />
      )}
      {hasDefault && (
        <DataSection
          title="System Generated Data"
          data={defaultStructuredData}
          icon={Database}
        />
      )}
      {hasOutcome && (
        <DataSection title="Call Outcome" data={outcome} icon={Target} />
      )}
    </div>
  );
};

export default CallDataTab;
