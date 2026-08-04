import { WORKSPACE_TYPE_OPTIONS } from "@/features/workspace/utils/constants";
import { Card, CardContent } from "@/shared/ui/card";
import { Check, GraduationCap, Settings2, ShoppingBag, Zap } from "lucide-react";

const VARIANT_ICONS = {
  shopify: { icon: ShoppingBag, badgeIcon: Check },
  school: { icon: GraduationCap, badgeIcon: Zap },
  custom: { icon: Settings2, badgeIcon: Check },
};

const TypeSelection = ({ onSelect }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">
          Choose Workspace Type
        </h2>
        <p className="text-muted-foreground">
          Select the type of workspace you want to create to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WORKSPACE_TYPE_OPTIONS.map(({ variant, label, description, iconBg, iconColor, badgeText, badgeColor }) => {
          const { icon: Icon, badgeIcon: BadgeIcon } = VARIANT_ICONS[variant];
          return (
            <Card
              key={variant}
              className="relative overflow-hidden cursor-pointer transition-all hover:border-primary hover:shadow-md group"
              onClick={() => onSelect(variant)}
            >
              <CardContent className="p-6 relative z-10 flex flex-col items-center text-center gap-4 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${iconBg} flex items-center justify-center shadow-inner`}>
                  <Icon className={`w-8 h-8 ${iconColor}`} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{label}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                <div className="mt-auto pt-2">
                  <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${badgeColor}`}>
                    <BadgeIcon className="w-3 h-3" />
                    {badgeText}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TypeSelection;
