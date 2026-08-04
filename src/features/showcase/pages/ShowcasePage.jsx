import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PhoneInput } from "@/shared/ui/phone-input.jsx";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  fetchShowcaseFlows,
  fetchShowcaseCalls,
} from "@/features/showcase/store/showcaseSlice";
import useShowcaseCall from "@/features/showcase/hooks/useShowcaseCall";
import { Copy, Check, Phone } from "lucide-react";
import ThemeSwitch from "@/shared/components/ThemeSwitch";
import ShowcasePlayer from "@/features/showcase/components/ShowcasePlayer";
import {
  FLOW_COLORS,
  VARIANT_ICON,
  SHOWCASE_VARIANT_VALUES,
} from "@/features/showcase/utils/constants";

const fmt = (s) =>
  `${Math.floor(s / 60)}:${Math.floor(s % 60)
    .toString()
    .padStart(2, "0")}`;

export default function ShowcasePage() {
  const dispatch = useDispatch();
  const { flows: flowsState, calls: callsState } = useSelector(
    (state) => state.showcase,
  );
  const flows = useMemo(() => flowsState.data || [], [flowsState.data]);
  const calls = useMemo(() => callsState.data || [], [callsState.data]);
  const loadingFlows = flowsState.loading;
  const loadingCalls = callsState.loading;

  useEffect(() => {
    dispatch(fetchShowcaseFlows());
    dispatch(fetchShowcaseCalls());
  }, [dispatch]);

  const {
    phone,
    name,
    loading,
    isPhoneValidState,
    handlePhone,
    handlePhoneValidation,
    setName,
    onCall,
  } = useShowcaseCall();

  const [selectedFlow, setSelectedFlow] = useState(null);
  const [copied, setCopied] = useState(false);

  const isOwnOrigin = useMemo(() => {
    try {
      return window.top.location.origin === window.location.origin;
    } catch {
      return false; // cross-origin iframe — external site
    }
  }, []);

  const handleCopyIframeUrl = () => {
    const url = window.location.href;
    const scriptOpen = '<script type="text/javascript">';
    const scriptClose = "<" + "/script>";
    const embedCode = `<!-- Voice Agent embed code begins -->
<div style="width:100%;height:700px;overflow:hidden" id="voice-agent-embed"></div>
${scriptOpen}
  (function (w, d) {
    var el = d.getElementById('voice-agent-embed');
    var iframe = d.createElement('iframe');
    iframe.src = "${url}";
    iframe.allow = 'microphone';
    iframe.setAttribute('frameborder', '0');
    iframe.style.cssText = 'width:100%;height:100%;border:none;border-radius:12px;';
    el.appendChild(iframe);
  })(window, document);
${scriptClose}
<!-- Voice Agent embed code ends -->`;
    navigator.clipboard.writeText(embedCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  useEffect(() => {
    if (flows.length && !selectedFlow) {
      setSelectedFlow(flows[0]);
    }
  }, [flows, selectedFlow]);

  const handleCall = () => {
    if (!selectedFlow) return;
    onCall({ flow: selectedFlow });
  };

  const canCall =
    phone.trim() && isPhoneValidState && selectedFlow && name.trim();

  return (
    <div className="h-screen flex flex-col bg-background text-foreground antialiased">
      {/* NAV */}
      <nav className="h-[52px] bg-card border-b border-border px-4 md:px-7 flex items-center sticky top-0 z-50 shrink-0">
        <span className="text-[16px] font-bold tracking-tight">
          Voice <span className="highlights">Agents</span>
        </span>
        <div className="ml-auto flex items-center gap-2">
          {isOwnOrigin && (
            <button
              type="button"
              onClick={handleCopyIframeUrl}
              className="flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg px-3 py-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check size={13} />
                  <span className="hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span className="hidden sm:inline">Copy iframe</span>
                </>
              )}
            </button>
          )}
          <ThemeSwitch />
        </div>
      </nav>

      {/* SHELL */}
      <div className="flex-1 flex flex-col lg:grid lg:min-h-0 lg:overflow-hidden lg:[grid-template-columns:1fr_340px]">
        {/* ── LEFT ── */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 md:px-6 py-6 md:py-7 flex flex-col gap-7">
          {/* Demo flows */}
          <section>
            <p className="text-xs font-semibold text-muted-foreground mb-3">
              Demo flows
            </p>
            {loadingFlows ? (
              <div
                className="grid gap-2.5"
                style={{
                  gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))",
                }}
              >
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-44 rounded-xl" />
                ))}
              </div>
            ) : (
              <div
                className="grid gap-2.5"
                style={{
                  gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))",
                }}
              >
                {flows.map((flow, idx) => {
                  const color = FLOW_COLORS[idx % FLOW_COLORS.length];

                  return (
                    <div
                      key={flow._id}
                      className="bg-card border border-border rounded-xl p-4 flex flex-col transition-all duration-150 hover:border-accent-foreground/20 hover:shadow-sm"
                    >
                      <div
                        className="w-9 h-9 rounded-[9px] flex items-center justify-center mb-3 text-[18px] shrink-0"
                        style={{ background: color.bg }}
                      >
                        {VARIANT_ICON[flow.flowType] || "🎯"}
                      </div>
                      <div className="text-[13px] font-semibold text-foreground mb-1">
                        {flow.title}
                      </div>
                      <div className="text-[11px] text-muted-foreground leading-[1.55] mb-3 flex-1">
                        {flow.description || flow.tagline}
                      </div>
                      {flow.tags?.[0] && (
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded inline-block mb-3 w-fit"
                          style={{ background: color.bg, color: color.tagText }}
                        >
                          {flow.tags[0]}
                        </span>
                      )}
                      <ShowcasePlayer url={flow.audioUrl} />
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Real customer calls */}
          <section>
            <p className="text-xs font-semibold text-muted-foreground mb-3">
              Real customer calls
            </p>
            {loadingCalls ? (
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton
                    key={i}
                    className="h-[68px] rounded-none border-b border-border last:border-b-0"
                  />
                ))}
              </div>
            ) : calls.length > 0 ? (
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                {calls.map((call) => (
                  <div
                    key={call._id}
                    className="flex flex-col gap-2 px-4 py-3 border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[13px] font-medium text-foreground">
                          {call.title}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {call.description || call.category}
                          {call.durationSecs
                            ? ` · ${fmt(call.durationSecs)}`
                            : ""}
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[10px] font-medium whitespace-nowrap shrink-0"
                      >
                        {call.languageLabel || call.language}
                      </Badge>
                    </div>
                    <ShowcasePlayer url={call.audioUrl} />
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        </div>

        {/* ── RIGHT — form panel ── */}
        <div className="max-h-[45%] lg:max-h-none shrink-0 lg:shrink bg-card border-t border-border lg:border-t-0 lg:border-l flex flex-col overflow-y-auto">
          <div className="p-4 md:p-6 flex-1 flex flex-col">
            <>
              <div className="mb-5">
                <div className="text-[16px] font-bold tracking-tight mb-1">
                  Try it on your number
                </div>
                <div className="text-[12px] text-muted-foreground leading-relaxed">
                  Pick a flow, enter your details — we&apos;ll call you in
                  seconds.
                </div>
              </div>

              {/* flow picker */}
              <span className="text-xs font-semibold text-muted-foreground mb-2.5 block">
                Choose a flow
              </span>
              <div className="flex flex-col gap-1.5 mb-5">
                {loadingFlows
                  ? [1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-[52px] rounded-xl" />
                    ))
                  : flows
                      .filter((flow) => SHOWCASE_VARIANT_VALUES.includes(flow.flowType))
                      .map((flow) => {
                        const isSel = selectedFlow?._id === flow._id;
                        return (
                          <button
                            key={flow._id}
                            type="button"
                            onClick={() => setSelectedFlow(flow)}
                            className={[
                              "flex flex-col items-start rounded-xl border-2 px-3 py-2.5 text-left w-full transition-all",
                              isSel
                                ? "border-primary bg-primary/5 shadow-sm shadow-primary/15"
                                : "border-border hover:border-primary/50 hover:bg-muted/30",
                            ].join(" ")}
                          >
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[15px] leading-none">
                                {VARIANT_ICON[flow.flowType] || "🎯"}
                              </span>
                              <span className="text-[12px] font-semibold text-foreground">
                                {flow.title}
                              </span>
                            </div>
                            <div className="text-[11px] leading-[1.35] pl-[23px] text-muted-foreground">
                              {flow.tagline || flow.description}
                            </div>
                          </button>
                        );
                      })}
              </div>

              <Separator className="mb-4" />

              {/* name + phone + call button */}
              <div className="lg:mt-auto flex flex-col gap-3">
                <div>
                  <Label className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                    Name
                  </Label>
                  <Input
                    type="text"
                    placeholder="Nirav Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="off"
                  />
                </div>
                <div>
                  <Label className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                    Phone number
                  </Label>
                  <PhoneInput
                    value={phone}
                    onChange={handlePhone}
                    onValidationChange={handlePhoneValidation}
                    showValidation={true}
                    validationMessage="Please enter a valid phone number"
                    placeholder="Enter phone number"
                    prefix=""
                    defaultCountry="in"
                    disabled={loading}
                  />
                </div>

                <Button
                  onClick={handleCall}
                  disabled={!canCall || loading}
                  className="w-full gap-2"
                >
                  {loading ? (
                    <div className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  ) : (
                    <Phone size={14} />
                  )}
                  {loading ? "Calling…" : "Call me now"}
                </Button>
              </div>
            </>
          </div>
        </div>
      </div>
    </div>
  );
}
