import CustomAppCard from "@/features/customApps/components/CustomAppCard";
import { Computer } from "lucide-react";
import { useSelector } from "react-redux";

const CustomAppsGridPage = () => {
  const { workspaceDetail } = useSelector((state) => state.workspace);
  const appUrls = workspaceDetail?.data?.iframeUrl || [];

  return (
    <div className="p-3 sm:p-6">
      <div className="mb-4 md:mb-6">
        <h2 className="font-semibold text-xl sm:text-2xl lg:text-3xl text-foreground mb-2">
          Custom Apps
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Access your custom integrated applications
        </p>
      </div>

      {appUrls.length === 0 ? (
        <div className="text-center py-8 sm:py-12 md:py-16 px-4 sm:px-6">
          <div className="relative mb-4 sm:mb-6 md:mb-8">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto rounded-full flex items-center justify-center border border-border bg-accent/5">
              <Computer className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-muted-foreground" />
            </div>
          </div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-2 sm:mb-3">
            No custom apps configured
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
            Contact your administrator to configure custom apps for your
            workspace.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {appUrls.map((appUrl, index) => (
            <CustomAppCard key={index} appUrl={appUrl} appIndex={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomAppsGridPage;
