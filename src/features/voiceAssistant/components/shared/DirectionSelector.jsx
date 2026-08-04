import { DIRECTIONS } from "@/features/voiceAssistant/utils/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { PhoneIncoming, PhoneOutgoing } from "lucide-react";

const DIRECTION_ICONS = {
  outbound: PhoneOutgoing,
  inbound: PhoneIncoming,
};

const DirectionSelector = ({ direction, onDirectionChange }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">
          How will this assistant be used?
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose whether the assistant will make outgoing calls or handle
          incoming calls.
        </p>
      </CardHeader>
      <CardContent className="grid gap-5 md:grid-cols-2">
        {DIRECTIONS.map((d) => {
          const selected = direction === d.id;
          const Icon = DIRECTION_ICONS[d.id];
          return (
            <button
              type="button"
              key={d.id}
              onClick={() => onDirectionChange(d.id)}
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
                    "flex h-12 w-12 items-center justify-center rounded-xl",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  ].join(" ")}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-base font-semibold text-foreground">
                  {d.title}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {d.description}
              </p>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default DirectionSelector;
