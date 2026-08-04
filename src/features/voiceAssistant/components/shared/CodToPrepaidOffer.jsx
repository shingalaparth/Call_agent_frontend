import SupportContactStep from "@/features/workspace/components/onboarding/SupportContactStep";
import SectionCard from "@/shared/components/Section";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { useSelector } from "react-redux";

const CodToPrepaidOffer = ({ offer = {}, onChange }) => {
  const workspaceDetail = useSelector(
    (state) => state.workspace.workspaceDetail,
  );
  const wsSupport = workspaceDetail?.data?.supportContacts;

  const set = (path, value) => {
    const keys = path.split(".");
    const updated = structuredClone(offer);
    let ref = updated;
    for (let i = 0; i < keys.length - 1; i++) {
      if (ref[keys[i]] === undefined) ref[keys[i]] = {};
      ref = ref[keys[i]];
    }
    ref[keys[keys.length - 1]] = value;
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl">
          💳
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Configure the prepaid offer
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Set the incentive this assistant will use to encourage customers to
            pay online.
          </p>
        </div>
      </div>

      {/* COD fee */}
      <SectionCard
        title="COD fee savings"
        description="The assistant will mention this fee to highlight how much the customer saves by switching to prepaid."
      >
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">COD fee <span aria-hidden="true" className="text-destructive">*</span></Label>
          <Input
            type="number"
            min="0"
            value={offer.codFee ?? ""}
            onChange={(e) => {
              const raw = e.target.value;
              set("codFee", raw === "" ? null : Math.max(0, Number(raw)));
            }}
            placeholder="e.g. 40"
          />
        </div>
      </SectionCard>

      {/* Payment link validity */}
      <SectionCard
        title="Payment link expires in"
        description="Tell customers how long the payment link will stay active."
      >
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">
            Validity (hours) <span aria-hidden="true" className="text-destructive">*</span>
          </Label>
          <Input
            type="number"
            min="1"
            max="48"
            value={offer.paymentLinkValidity ?? ""}
            onChange={(e) => {
              const raw = e.target.value;
              set(
                "paymentLinkValidity",
                raw === "" ? null : Math.min(48, Math.max(1, Number(raw))),
              );
            }}
            placeholder="e.g. 24 (1–48 hrs)"
          />
          <p className="text-xs text-muted-foreground">
            Between 1 and 48 hours.
          </p>
        </div>
      </SectionCard>

      {/* Support contact */}
      <SectionCard
        title="Support contact"
        description="Customers will be directed here if they need help during the call."
      >
        <SupportContactStep
          emailRequired
          data={{
            phoneNumber: offer.supportContacts?.phoneNumber ?? wsSupport?.phoneNumber ?? "",
            email: offer.supportContacts?.email ?? wsSupport?.email ?? "",
          }}
          onChange={(field, value) => set(`supportContacts.${field}`, value)}
        />
      </SectionCard>
    </div>
  );
};

export default CodToPrepaidOffer;
