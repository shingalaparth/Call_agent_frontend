import TcModal from "@/features/onboarding/components/TcModal";
import { Button } from "@/shared/ui/button";
import { ArrowRight, Pencil } from "lucide-react";
import { useState } from "react";

const ReviewStep = ({ formValues, shop, onLaunch, isLaunching, onEdit }) => {
  const [tcModalOpen, setTcModalOpen] = useState(false);
  const [tcAccepted, setTcAccepted] = useState(false);

  const ts = formValues.trustSignals ?? {};
  const rp = formValues.policyFramework?.returnPolicy ?? {};
  const sp = formValues.policyFramework?.shippingPolicy ?? {};

  const returnsValue =
    rp.enabled === true
      ? `Yes · ${rp.windowDays} days, fee ₹${rp.processingFee?.amount}, refund ${rp.refundTimelineDays}d`
      : rp.enabled === false
      ? "No"
      : "";

  const shippingValue =
    sp.enabled === true
      ? `Yes · ${sp.deliveryTimeline?.minDays}–${sp.deliveryTimeline?.maxDays} days, free >₹${sp.freeShippingMinOrderValue}`
      : sp.enabled === false
      ? "No"
      : "";

  const sections = [
    {
      step: 1,
      title: "Account",
      fields: [
        { label: "Store Domain", value: formValues.shopDomain || shop },
        { label: "Store Name", value: formValues.storeName },
        { label: "Email", value: formValues.email },
      ],
    },
    {
      step: 2,
      title: "Store",
      fields: [
        { label: "Description", value: ts.valuePropositionOneLiner },
        { label: "Rating", value: ts.storeRating },
        { label: "Customers", value: ts.customersTillDate },
        { label: "Orders", value: ts.totalOrdersFulfilled },
      ],
    },
    {
      step: 3,
      title: "Policies & Contact",
      fields: [
        { label: "Returns", value: returnsValue },
        { label: "Shipping", value: shippingValue },
        {
          label: "Support Phone",
          value: formValues.supportContacts?.phoneNumber,
        },
        { label: "Support Email", value: formValues.supportContacts?.email },
        { label: "Currency", value: formValues.currencyCode },
        { label: "Timezone", value: formValues.timezone },
      ],
    },
  ].map((s) => ({
    ...s,
    fields: s.fields.map((f) => ({ ...f, value: f.value || "--" })),
  }));

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <h1 className="text-2xl font-extrabold text-foreground tracking-tight mb-1.5">
        Review &amp; Launch.
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
        Confirm your details before going live.
      </p>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto min-h-0">
        {sections.map(({ step, title, fields }) => (
          <div
            key={step}
            className="border border-border rounded-xl p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {title}
              </span>
              <button
                type="button"
                className="text-xs text-foreground font-semibold flex items-center gap-1 hover:underline"
                onClick={() => onEdit(step)}
              >
                <Pencil className="w-3 h-3" /> Edit
              </button>
            </div>
            {fields.map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm gap-4">
                <span className="text-muted-foreground shrink-0">{label}</span>
                <span className="font-medium text-foreground truncate text-right max-w-[60%]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-border flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <input
            type="checkbox"
            id="tcCheck"
            checked={tcAccepted}
            onChange={(e) => setTcAccepted(e.target.checked)}
            className="w-4 h-4 shrink-0 cursor-pointer accent-foreground"
          />
          <label htmlFor="tcCheck" className="cursor-pointer">
            I agree to the{" "}
            <button
              type="button"
              className="text-foreground font-semibold underline underline-offset-[3px] cursor-pointer"
              onClick={() => setTcModalOpen(true)}
            >
              Terms &amp; Conditions
            </button>
          </label>
        </div>
        <Button
          className="gap-2 px-6 font-bold"
          disabled={!tcAccepted || !!isLaunching}
          onClick={onLaunch}
        >
          {isLaunching ? "Launching..." : "Launch"}
          {!isLaunching && <ArrowRight className="w-4 h-4" />}
        </Button>
      </div>

      <TcModal
        isOpen={tcModalOpen}
        onClose={() => setTcModalOpen(false)}
        onAccept={() => setTcAccepted(true)}
      />
    </div>
  );
};

export default ReviewStep;
