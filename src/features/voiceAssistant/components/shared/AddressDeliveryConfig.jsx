import SupportContactStep from "@/features/workspace/components/onboarding/SupportContactStep";
import SectionCard from "@/shared/components/Section";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { useSelector } from "react-redux";

const AddressDeliveryConfig = ({ config = {}, onChange }) => {
  const workspaceDetail = useSelector((state) => state.workspace.workspaceDetail);
  const wsDelivery = workspaceDetail?.data?.policyFramework?.shippingPolicy?.deliveryTimeline;
  const wsSupport = workspaceDetail?.data?.supportContacts;

  const set = (path, value) => {
    const keys = path.split(".");
    const updated = structuredClone(config);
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
          📋
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Configure how address verification should work
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Set the delivery expectation after a valid address is captured.
          </p>
        </div>
      </div>

      {/* Expected delivery */}
      <SectionCard
        title="Expected delivery after address verification"
        description="Tell customers when delivery is expected once a usable address has been received."
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-foreground">Minimum days <span aria-hidden="true" className="text-destructive">*</span></Label>
            <Input
              type="number"
              min="1"
              value={config.minDays ?? wsDelivery?.minDays ?? ""}
              onChange={(e) => {
                const raw = e.target.value;
                set("minDays", raw === "" ? "" : Math.max(1, Number(raw)));
              }}
              placeholder="e.g. 3"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-foreground">Maximum days <span aria-hidden="true" className="text-destructive">*</span></Label>
            <Input
              type="number"
              min="1"
              value={config.maxDays ?? wsDelivery?.maxDays ?? ""}
              onChange={(e) => {
                const raw = e.target.value;
                set("maxDays", raw === "" ? "" : Math.max(1, Number(raw)));
              }}
              placeholder="e.g. 7"
            />
          </div>
        </div>
      </SectionCard>

      {/* Support contact */}
      <SectionCard
        title="Support contact"
        description="Customers will be directed here if they prefer to share details outside the call."
      >
        <SupportContactStep
          emailRequired
          data={{
            phoneNumber: config.supportContacts?.phoneNumber ?? wsSupport?.phoneNumber ?? "",
            email: config.supportContacts?.email ?? wsSupport?.email ?? "",
          }}
          onChange={(field, value) => set(`supportContacts.${field}`, value)}
        />
      </SectionCard>
    </div>
  );
};

export default AddressDeliveryConfig;
