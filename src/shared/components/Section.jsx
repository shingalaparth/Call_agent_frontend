import { cn } from "@/lib/utils";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Info } from "lucide-react";

export function SectionCard({ title, description, children, className, icon }) {
  return (
    <Card className={cn("border-border/50 shadow-sm", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          {icon}
          {title}
          {description && (
            <ShowToolTip tooltipContent={description} side="right">
              <Info className="h-4 w-4 text-muted-foreground cursor-help" />
            </ShowToolTip>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default SectionCard;
