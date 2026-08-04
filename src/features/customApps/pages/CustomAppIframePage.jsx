import { routes } from "@/app/routes/paths";
import { getAppName } from "@/features/customApps/utils/urlUtils";
import { Button } from "@/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const CustomAppIframePage = () => {
  const navigate = useNavigate();
  const { appIndex } = useParams();
  const [loading, setLoading] = useState(true);

  const { workspaceDetail } = useSelector((state) => state.workspace);
  const iframeUrls = workspaceDetail?.data?.iframeUrl || [];

  // Handle backward compatibility - if iframeUrl is a string, convert to array
  const appUrls = Array.isArray(iframeUrls)
    ? iframeUrls
    : [iframeUrls].filter(Boolean);

  const appUrl = appUrls[parseInt(appIndex, 10)] || "";

  const handleGoBack = () => {
    navigate(routes.wk.customApps.index);
  };

  if (!appUrl) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            App not found
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            The requested custom app could not be loaded.
          </p>
          <Button onClick={handleGoBack} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Custom Apps
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col overflow-y-auto">
      {/* Header with back button */}
      <div className="flex items-center gap-3 p-3 sm:p-4 border-b border-border bg-card/50 backdrop-blur-sm">
        <Button
          variant="outline"
          size="sm"
          onClick={handleGoBack}
          className="bg-card/50 border-border text-card-foreground hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex-1">
          <h2 className="font-semibold text-base sm:text-lg text-foreground">
            {getAppName(appUrl)}
          </h2>
        </div>
      </div>

      {/* Iframe container */}
      <div className="flex-1 relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm z-10">
            <div className="flex items-center gap-3">
              <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
              <span className="text-sm text-muted-foreground">
                Loading custom app...
              </span>
            </div>
          </div>
        )}
        <iframe
          src={appUrl}
          className="w-full h-full border-0"
          title={getAppName(appUrl)}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads allow-popups-to-escape-sandbox"
          allow="clipboard-read; clipboard-write"
          onLoad={() => setLoading(false)}
        />
      </div>
    </div>
  );
};

export default CustomAppIframePage;
