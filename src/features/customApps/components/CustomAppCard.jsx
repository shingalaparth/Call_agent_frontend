import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { ExternalLink } from "lucide-react";
import { getAppName } from "@/features/customApps/utils/urlUtils";
import { routes } from "@/app/routes/paths";

const CustomAppCard = ({ appUrl, appIndex }) => {
  const navigate = useNavigate();

  const handleOpenApp = () => {
    navigate(routes.wk.customApps.get(appIndex), { state: { appUrl } });
  };

  return (
    <Card className="relative overflow-hidden border border-border/50 bg-card backdrop-blur-sm hover:bg-accent/5 transform hover:scale-105 transition-all duration-200 cursor-pointer">
      <CardHeader className="!pb-3">
        <div className="flex items-start justify-between mb-3">
          <div className="w-16 h-16 rounded-xl bg-primary/10 border border-border/50 flex items-center justify-center">
            <ExternalLink className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h3 className="font-semibold text-xl text-foreground mb-1">
          {getAppName(appUrl)}
        </h3>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 min-h-10">
          {appUrl}
        </p>
        <div className="flex justify-between gap-2">
          <Button variant="outline" className="w-full" onClick={handleOpenApp}>
            Open App
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomAppCard;
