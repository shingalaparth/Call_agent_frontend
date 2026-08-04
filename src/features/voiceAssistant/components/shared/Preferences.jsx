import {
  AGE_GROUPS,
  AUDIENCE_OPTIONS,
  LOCATION_TIERS,
  PAYMENT_OPTIONS,
} from "@/features/voiceAssistant/utils/constants";
import { cn } from "@/lib/utils";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import {
  ArrowLeftRight,
  Banknote,
  Check,
  CreditCard,
  Users,
} from "lucide-react";

const PAYMENT_ICONS = {
  online: CreditCard,
  cod: Banknote,
  both: ArrowLeftRight,
};

const Preferences = ({
  icpAudience,
  onAudienceToggle,
  icpAgeGroups,
  onAgeGroupToggle,
  icpLocationTiers,
  onLocationTierToggle,
  mode,
  onModeChange,
  codFee,
  onCodFeeChange,
}) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Users className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Customer Preferences
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Shape how the assistant talks to your customers based on who they
            are and how they pay.
          </p>
        </div>
      </div>

      {/* ── Payment Option ── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Payment option{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </span>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {PAYMENT_OPTIONS.map((opt) => {
            const active = mode === opt.value;
            const Icon = PAYMENT_ICONS[opt.value];
            const hasCodInput =
              active && (opt.value === "cod" || opt.value === "both");
            return (
              <div
                key={opt.value}
                onClick={() => onModeChange(opt.value)}
                className={cn(
                  "relative flex flex-col items-center justify-between rounded-xl border px-4 py-4 transition-all duration-200 cursor-pointer min-h-[120px]",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:bg-muted/30 hover:border-muted-foreground/40",
                )}
              >
                {active && (
                  <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                    <Check
                      className="h-2.5 w-2.5 text-primary-foreground"
                      strokeWidth={3}
                    />
                  </span>
                )}
                <div className="flex flex-col items-center gap-1.5">
                  <Icon
                    className={cn(
                      "h-6 w-6",
                      active ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <Label
                    className={cn(
                      "text-sm font-semibold cursor-pointer",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    {opt.label}
                  </Label>
                </div>
                {hasCodInput ? (
                  <div className="w-full" onClick={(e) => e.stopPropagation()}>
                    <div className="relative">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                        ₹
                      </span>
                      <Input
                        type="number"
                        min={0}
                        placeholder="COD charges"
                        className="pl-6 h-7 text-xs border-primary focus-visible:ring-primary/30 bg-background"
                        value={codFee ?? ""}
                        onChange={(e) =>
                          onCodFeeChange(
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                          )
                        }
                      />
                    </div>
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground text-center">
                    {opt.sub}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Who buys from you? ── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Who buys from you?
          </span>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {AUDIENCE_OPTIONS.map((opt) => {
            const active = icpAudience.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => onAudienceToggle(opt.value)}
                className={cn(
                  "relative flex flex-col items-center gap-2 rounded-xl border px-4 py-4 transition-all duration-200 cursor-pointer",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:bg-muted/30 hover:border-muted-foreground/40",
                )}
              >
                {active && (
                  <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                    <Check
                      className="h-2.5 w-2.5 text-primary-foreground"
                      strokeWidth={3}
                    />
                  </span>
                )}
                <img
                  src={opt.image}
                  alt={opt.label}
                  className="h-16 w-16 object-contain"
                />
                <span className="text-sm font-medium text-foreground">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Age Groups ── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Age groups
          </span>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {AGE_GROUPS.map((group) => {
            const active = icpAgeGroups.includes(group.value);
            const [name, range] = group.label.split(" (");
            return (
              <button
                key={group.value}
                onClick={() => onAgeGroupToggle(group.value)}
                className={cn(
                  "flex flex-col items-start gap-0.5 rounded-xl border px-4 py-4 text-left transition-all duration-200 cursor-pointer",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:bg-muted/30 hover:border-muted-foreground/40",
                )}
              >
                <span className="text-sm font-bold">{name}</span>
                {range && (
                  <span className="text-xs opacity-60">
                    {range.replace(")", "")}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Where are they? ── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Where are they?
          </span>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATION_TIERS.map((tier) => {
            const active = icpLocationTiers.includes(tier.value);
            return (
              <button
                key={tier.value}
                onClick={() => onLocationTierToggle(tier.value)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 cursor-pointer",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:bg-muted/30 hover:border-muted-foreground/40",
                )}
              >
                <span className="text-xl">{tier.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-none text-foreground">
                    {tier.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {tier.sub}
                  </p>
                </div>
                {active && (
                  <Check
                    className="h-4 w-4 shrink-0 text-primary"
                    strokeWidth={2.5}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Preferences;
