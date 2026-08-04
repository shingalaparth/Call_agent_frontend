import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { VARIANTS } from "@/features/voiceAssistant/utils/constants";

const VariantSelector = ({ variant, onVariantChange, direction }) => {
  const availableVariants =
    direction === "inbound"
      ? VARIANTS.filter((v) => v.id === "custom")
      : VARIANTS;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">
          Choose what this assistant should do
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick a setup. We&apos;ll pre-fill the best defaults to get you
          started.
        </p>
      </CardHeader>
      <CardContent className="grid gap-5 md:grid-cols-2">
        {availableVariants.map((v) => {
          const selected = variant === v.id;
          return (
            <button
              type="button"
              key={v.id}
              onClick={() => onVariantChange(v.id)}
              className={[
                "flex flex-col items-start gap-4 rounded-xl border-2 p-6 text-left transition-all",
                selected
                  ? "border-primary bg-primary/5 shadow-md shadow-primary/15"
                  : "border-border hover:border-primary/50 hover:bg-muted/30",
              ].join(" ")}
            >
              <div className="flex items-center gap-4">
                <div
                  className={[
                    "flex h-12 w-12 items-center justify-center rounded-xl text-2xl",
                    selected ? "bg-primary/10" : "bg-muted",
                  ].join(" ")}
                >
                  {v.icon}
                </div>
                <div>
                  <div className="text-base font-semibold text-foreground">
                    {v.title}
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {v.description}
              </p>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default VariantSelector;
