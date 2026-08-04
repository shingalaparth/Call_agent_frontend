import {
  fetchWhatsappTemplateDetailAPI,
  fetchWhatsappTemplatesAPI,
  sendWhatsappMessageAPI,
} from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import {
  TEMPLATE_CATEGORY_CLASSES,
  TEMPLATE_STATUS_CLASSES,
  getTemplatePreviewText,
  isDynamicUrl,
  stripTemplateVar,
} from "@/features/whatsappAssistant/utils/constants";
import InputField from "@/shared/components/InputField";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import {
  ChevronLeft,
  LayoutTemplate,
  Loader2,
  Search,
  Send,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const SendTemplateModal = ({ assistant, toNumber, open, onClose, onSent }) => {
  const assistantId = assistant?._id;
  const assistantInactive = assistant
    ? assistant.isActive === false || assistant.archivedAt != null
    : false;
  const inactiveTooltip =
    "This assistant is inactive — reactivate it before sending.";
  const dispatch = useDispatch();
  const { whatsappTemplates, whatsappTemplateDetail, sendWhatsappMessage } =
    useSelector((state) => state.whatsappAssistant);

  const templateList = whatsappTemplates?.data ?? [];
  const loadingTemplates = whatsappTemplates?.loading ?? false;
  const templateDetail = whatsappTemplateDetail?.data ?? null;
  const sending = sendWhatsappMessage?.loading ?? false;

  const [phoneNumber, setPhoneNumber] = useState("");
  const [templateStep, setTemplateStep] = useState("select");
  const [templateSearch, setTemplateSearch] = useState("");
  const [selectingId, setSelectingId] = useState(null);
  const [bodyVars, setBodyVars] = useState({});
  const [headerVars, setHeaderVars] = useState({});
  const [headerMediaLink, setHeaderMediaLink] = useState("");
  const [headerMediaId, setHeaderMediaId] = useState("");
  const [btnPayloads, setBtnPayloads] = useState([]);

  useEffect(() => {
    dispatch(fetchWhatsappTemplatesAPI());
  }, [dispatch]);

  const resetVars = () => {
    setBodyVars({});
    setHeaderVars({});
    setHeaderMediaLink("");
    setHeaderMediaId("");
    setBtnPayloads([]);
  };

  const handleClose = () => {
    setPhoneNumber("");
    setTemplateStep("select");
    setTemplateSearch("");
    resetVars();
    onClose();
  };

  const handleBack = () => {
    setTemplateStep("select");
    resetVars();
  };

  const selectTemplate = async (item) => {
    setSelectingId(item._id);
    const detail = await dispatch(fetchWhatsappTemplateDetailAPI(item._id));
    setSelectingId(null);
    if (!detail) return;
    const vars = detail.variables ?? {};
    setBodyVars(
      Object.fromEntries(
        (vars.body ?? []).map(stripTemplateVar).map((k) => [k, ""]),
      ),
    );
    setHeaderVars(
      Object.fromEntries(
        (vars.header ?? []).map(stripTemplateVar).map((k) => [k, ""]),
      ),
    );
    setHeaderMediaLink("");
    setHeaderMediaId("");
    const buttonsComp = detail.components?.find((c) => c.type === "BUTTONS");
    setBtnPayloads(Array(buttonsComp?.buttons?.length ?? 0).fill(""));
    setTemplateStep("fill");
  };

  const buildPayload = () => {
    if (!templateDetail) return null;
    const components = [];
    const headerComp = templateDetail.components?.find(
      (c) => c.type === "HEADER",
    );
    const bodyComp = templateDetail.components?.find((c) => c.type === "BODY");
    const buttonsComp = templateDetail.components?.find(
      (c) => c.type === "BUTTONS",
    );

    if (headerComp?.format === "TEXT" && Object.keys(headerVars).length > 0)
      components.push({
        type: "header",
        parameters: Object.values(headerVars).map((v) => ({
          type: "text",
          text: v,
        })),
      });

    if (
      headerComp &&
      headerComp.format !== "TEXT" &&
      (headerMediaLink.trim() || headerMediaId.trim())
    ) {
      const fmt = headerComp.format.toLowerCase();
      const media = {};
      if (headerMediaLink) media.link = headerMediaLink;
      if (headerMediaId) media.id = headerMediaId;
      components.push({
        type: "header",
        parameters: [{ type: fmt, [fmt]: media }],
      });
    }

    if (bodyComp && Object.keys(bodyVars).length > 0)
      components.push({
        type: "body",
        parameters: Object.entries(bodyVars).map(([key, v]) => ({
          type: "text",
          parameter_name: key,
          text: v,
        })),
      });

    buttonsComp?.buttons?.forEach((btn, idx) => {
      if (btn.type === "QUICK_REPLY" && btnPayloads[idx]?.trim())
        components.push({
          type: "button",
          sub_type: "quick_reply",
          index: idx,
          parameters: [{ type: "text", text: btnPayloads[idx] }],
        });
      else if (
        btn.type === "URL" &&
        isDynamicUrl(btn.url) &&
        btnPayloads[idx]?.trim()
      )
        components.push({
          type: "button",
          sub_type: "url",
          index: idx,
          parameters: [{ type: "text", text: btnPayloads[idx] }],
        });
    });

    return {
      name: templateDetail.name,
      language: templateDetail.language,
      components: components.length > 0 ? components : undefined,
    };
  };

  const activeNumber = toNumber ?? phoneNumber;
  const numberValid = toNumber
    ? true
    : phoneNumber.length >= 10 && phoneNumber.length <= 15;

  const handleSend = async () => {
    if (!numberValid) return;
    const payload = buildPayload();
    if (!payload) return;
    const ok = await dispatch(
      sendWhatsappMessageAPI(assistantId, activeNumber, null, [], [], payload),
    );
    if (ok) {
      handleClose();
      onSent?.();
    }
  };

  const filteredTemplates = templateList.filter(
    (t) =>
      t.name?.toLowerCase().includes(templateSearch.toLowerCase()) ||
      (t.category ?? "").toLowerCase().includes(templateSearch.toLowerCase()),
  );

  const headerComp = templateDetail?.components?.find(
    (c) => c.type === "HEADER",
  );
  const bodyComp = templateDetail?.components?.find((c) => c.type === "BODY");
  const buttonsComp = templateDetail?.components?.find(
    (c) => c.type === "BUTTONS",
  );
  const headerNeedsMedia = headerComp && headerComp.format !== "TEXT";

  const canSend =
    templateStep === "fill" &&
    templateDetail !== null &&
    !Object.values(bodyVars).some((v) => !v.trim()) &&
    !Object.values(headerVars).some((v) => !v.trim()) &&
    (headerNeedsMedia
      ? headerMediaLink.trim().length > 0 || headerMediaId.trim().length > 0
      : true);

  const isFill = templateStep === "fill" && templateDetail;
  const disabled = sending || !numberValid;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent
        className="sm:max-w-md flex flex-col gap-0 p-0 overflow-hidden max-h-[90vh]"
        showCloseButton={false}
      >
        {/* Header */}
        <DialogHeader className="flex flex-row items-center gap-3 px-5 py-4 border-b border-border shrink-0">
          {isFill ? (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full shrink-0"
              onClick={handleBack}
              disabled={sending}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          ) : (
            <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <LayoutTemplate className="h-4 w-4" />
            </div>
          )}
          <DialogTitle className="text-sm font-bold leading-none flex-1 truncate">
            {isFill ? templateDetail.name : "Select Template"}
          </DialogTitle>
          {isFill && templateDetail?.language && (
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground shrink-0">
              {templateDetail.language}
            </span>
          )}
          {isFill && templateDetail?.status && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground shrink-0">
              {templateDetail.status}
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full shrink-0"
            onClick={handleClose}
            disabled={sending}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {/* Phone number input (only when no toNumber passed) */}
        {!toNumber && (
          <div className="px-5 pt-4 pb-3 border-b border-border shrink-0">
            <InputField
              label="Phone Number"
              placeholder="91XXXXXXXXXX"
              value={phoneNumber}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                if (val.length <= 15) setPhoneNumber(val);
              }}
              disabled={sending}
              inputMode="tel"
              required
            />
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto min-h-0 flex flex-col overflow-hidden">
          {open && (
            <>
              {/* Step 1 — Select */}
              {templateStep === "select" && (
                <>
                  <div className="px-5 py-2 border-b border-border shrink-0">
                    <div className="flex items-center gap-2 rounded-xl px-3 py-2 border border-border bg-background focus-within:border-primary transition-colors">
                      <Search className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                      <input
                        className="flex-1 bg-transparent border-none outline-none text-xs text-foreground placeholder:text-muted-foreground"
                        placeholder="Search by name or category..."
                        value={templateSearch}
                        onChange={(e) => setTemplateSearch(e.target.value)}
                      />
                      {templateSearch && (
                        <button
                          onClick={() => setTemplateSearch("")}
                          className="text-muted-foreground"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="overflow-y-auto" style={{ maxHeight: 260 }}>
                    {loadingTemplates ? (
                      <div className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-xs">Loading templates...</span>
                      </div>
                    ) : filteredTemplates.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8 gap-1.5 text-muted-foreground">
                        <LayoutTemplate className="w-5 h-5 opacity-40" />
                        <span className="text-xs">
                          {templateSearch
                            ? "No templates match your search"
                            : "No templates found"}
                        </span>
                      </div>
                    ) : (
                      filteredTemplates.map((t) => (
                        <button
                          key={t._id}
                          type="button"
                          disabled={!!selectingId}
                          onClick={() => selectTemplate(t)}
                          className="flex items-center gap-3 w-full px-5 py-2.5 text-left transition-colors hover:bg-muted/50 disabled:opacity-60"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold truncate text-foreground">
                              {t.name}
                            </p>
                            <p
                              className={`text-[10px] mt-0.5 ${
                                TEMPLATE_CATEGORY_CLASSES[t.category] ??
                                "text-muted-foreground"
                              }`}
                            >
                              {t.category}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {t.status && (
                              <span
                                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                                  TEMPLATE_STATUS_CLASSES[t.status] ??
                                  "bg-muted text-muted-foreground"
                                }`}
                              >
                                {t.status}
                              </span>
                            )}
                            {t.language && (
                              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground">
                                {t.language}
                              </span>
                            )}
                          </div>
                          {selectingId === t._id && (
                            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0 text-muted-foreground" />
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </>
              )}

              {/* Step 2 — Fill */}
              {templateStep === "fill" && templateDetail && (
                <>
                  <div
                    className="overflow-y-auto px-5 py-3 space-y-3"
                    style={{ maxHeight: 340 }}
                  >
                    {bodyComp?.text && (
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          Preview
                        </Label>
                        <div className="text-xs px-3 py-2.5 rounded-lg leading-relaxed whitespace-pre-line border border-border bg-muted/30 text-muted-foreground">
                          {getTemplatePreviewText(
                            bodyComp.text,
                            bodyVars,
                            headerVars,
                          )}
                        </div>
                      </div>
                    )}

                    {Object.keys(headerVars).length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          Header Variables{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <div className="space-y-2">
                          {Object.keys(headerVars).map((key) => (
                            <InputField
                              key={key}
                              label={key}
                              placeholder={`Enter ${key}`}
                              value={headerVars[key]}
                              onChange={(e) =>
                                setHeaderVars((prev) => ({
                                  ...prev,
                                  [key]: e.target.value,
                                }))
                              }
                              disabled={disabled}
                              required
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {Object.keys(bodyVars).length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          Body Variables{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <div className="space-y-2">
                          {Object.keys(bodyVars).map((key) => (
                            <InputField
                              key={key}
                              label={key}
                              placeholder={`Enter ${key}`}
                              value={bodyVars[key]}
                              onChange={(e) =>
                                setBodyVars((prev) => ({
                                  ...prev,
                                  [key]: e.target.value,
                                }))
                              }
                              disabled={disabled}
                              required
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {headerNeedsMedia && headerComp && (
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          Header {headerComp.format}{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          placeholder="Public URL"
                          value={headerMediaLink}
                          onChange={(e) => setHeaderMediaLink(e.target.value)}
                          disabled={disabled}
                          className="h-8 text-xs"
                        />
                        <Input
                          placeholder="WhatsApp Media ID (optional)"
                          value={headerMediaId}
                          onChange={(e) => setHeaderMediaId(e.target.value)}
                          disabled={disabled}
                          className="h-8 text-xs"
                        />
                      </div>
                    )}

                    {(buttonsComp?.buttons?.length ?? 0) > 0 && (
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          Button Payloads{" "}
                          <span className="font-normal normal-case tracking-normal">
                            (optional)
                          </span>
                        </Label>
                        <div className="space-y-1.5">
                          {buttonsComp.buttons.map((btn, i) => {
                            const show =
                              btn.type === "QUICK_REPLY" ||
                              (btn.type === "URL" && btn.url?.includes("{{"));
                            if (!show) return null;
                            return (
                              <div key={i} className="flex items-center gap-2">
                                <span className="text-[10px] font-semibold px-2 py-1 rounded-md bg-muted text-muted-foreground shrink-0">
                                  {btn.text}
                                </span>
                                <Input
                                  value={btnPayloads[i] ?? ""}
                                  onChange={(e) =>
                                    setBtnPayloads((prev) =>
                                      prev.map((p, j) =>
                                        j === i ? e.target.value : p,
                                      ),
                                    )
                                  }
                                  placeholder={
                                    btn.type === "URL"
                                      ? "Dynamic URL value"
                                      : "Custom payload"
                                  }
                                  disabled={disabled}
                                  className="h-8 text-xs"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="px-5 py-2.5 border-t border-border shrink-0">
                    {assistantInactive ? (
                      <ShowToolTip tooltipContent={inactiveTooltip}>
                        <span className="block w-full cursor-not-allowed">
                          <Button
                            type="button"
                            className="w-full gap-2 h-9 pointer-events-none"
                            disabled
                          >
                            <Send className="w-4 h-4" />
                            Send Template
                          </Button>
                        </span>
                      </ShowToolTip>
                    ) : (
                      <Button
                        type="button"
                        className="w-full gap-2 h-9"
                        disabled={!canSend || disabled}
                        onClick={handleSend}
                      >
                        {sending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        {sending ? "Sending..." : "Send Template"}
                      </Button>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SendTemplateModal;
