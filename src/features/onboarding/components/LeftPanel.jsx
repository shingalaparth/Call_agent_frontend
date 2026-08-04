import { LEFT_PANEL_STEPS } from "@/features/onboarding/utils/constants";
import ThemeSwitch from "@/shared/components/ThemeSwitch";
import { Badge } from "@/shared/ui/badge";

const LeftPanel = ({ step, shop }) => {
  const storeDomain = shop || "your-store.myshopify.com";
  const content =
    LEFT_PANEL_STEPS.find((s) => s.step === step) || LEFT_PANEL_STEPS[0];

  return (
    <aside className="hidden md:flex w-[340px] shrink-0 bg-foreground text-background flex-col p-10 relative z-10">
      {/* Logo */}
      <div className="flex justify-between items-center mb-8 shrink-0">
        <h1 className="text-xl font-bold text-background">
          Voice <span className="highlights">Agents</span>
        </h1>
        <ThemeSwitch />
      </div>

      {/* Step content — fades when step changes */}
      <div key={step} className="flex flex-col flex-1 animate-[fade_0.3s_ease]">
        <div>
          {/* Pill */}
          <Badge
            variant="outline"
            className="mb-4 gap-1.5 border-background/20 bg-background/10 text-background/80 hover:bg-background/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
            {content.pill}
          </Badge>

          {/* Store domain — always visible */}
          <p className="text-xl font-bold leading-tight tracking-tight break-all mb-2 text-background">
            {storeDomain}
          </p>

          {/* Heading */}
          <p className="text-lg font-medium leading-snug tracking-tight mt-2 text-background/90">
            {content.heading}{" "}
            <span className="text-background/50">{content.headingMuted}</span>
          </p>
        </div>

        {/* Benefits */}
        <ul className="flex flex-col gap-5 mt-auto">
          {content.benefits.map(({ icon: Icon, text }, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-background/75 leading-relaxed"
            >
              <div className="w-7 h-7 rounded-md bg-background/10 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-background/85" />
              </div>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default LeftPanel;
