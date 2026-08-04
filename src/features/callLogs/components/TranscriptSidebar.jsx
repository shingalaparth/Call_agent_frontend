import CallRecordingSection from "@/features/callLogs/components/CallRecordingSection";
import CallDataTab from "@/features/callLogs/components/transcriptSidebar/CallDataTab";
import OverviewTab from "@/features/callLogs/components/transcriptSidebar/OverviewTab";
import TimelineTab from "@/features/callLogs/components/transcriptSidebar/TimelineTab";
import TranscriptTab from "@/features/callLogs/components/transcriptSidebar/TranscriptTab";
import { buildCallLogDetail } from "@/features/callLogs/utils/buildCallLogDetail";
import { fetchCallLogDetail } from "@/features/campaign/store/campaignSlice";
import { cn } from "@/lib/utils";
import { shortLinkApi } from "@/shared/store/commonSlice";
import { Button } from "@/shared/ui/button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/shared/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { encrypt } from "@/shared/utils/encrypt";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Database,
  FileText,
  Loader2,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

const callIds = [];

const TranscriptSidebar = ({
  callLogId,
  callLogIds = callIds,
  onCallLogChange,
  onClose,
  workspaceId,
}) => {
  const dispatch = useDispatch();
  const linkLoader =
    useSelector((state) => state?.common?.shortLink?.linkLoader) ?? false;

  const [transcriptDetail, setTranscriptDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const {
    transcript,
    finalTranscriptUrl,
    summary,
    recordingUrl,
    success_evaluation,
    variableValues,
    structuredData,
    callLogs,
    processedData,
    outcome,
    shortLink,
  } = transcriptDetail || {};

  const [finalTranscript, setFinalTranscript] = useState(null);

  useEffect(() => {
    if (!finalTranscriptUrl) {
      setFinalTranscript(null);
      return;
    }
    fetch(finalTranscriptUrl)
      .then((r) => r.json())
      .then((data) => setFinalTranscript(Array.isArray(data) ? data : null))
      .catch(() => setFinalTranscript(null));
  }, [finalTranscriptUrl]);

  const callNavigation = useMemo(() => {
    const currentIndex = callLogIds.findIndex((id) => id === callLogId);
    return {
      currentIndex,
      isFirst: currentIndex <= 0,
      isLast: currentIndex >= callLogIds.length - 1,
      previousId: callLogIds[currentIndex - 1],
      nextId: callLogIds[currentIndex + 1],
    };
  }, [callLogIds, callLogId]);

  const handlePrevious = useCallback(() => {
    if (!callNavigation.isFirst && onCallLogChange) {
      onCallLogChange(callNavigation.previousId);
    }
  }, [callNavigation.isFirst, callNavigation.previousId, onCallLogChange]);

  const handleNext = useCallback(() => {
    if (!callNavigation.isLast && onCallLogChange) {
      onCallLogChange(callNavigation.nextId);
    }
  }, [callNavigation.isLast, callNavigation.nextId, onCallLogChange]);

  const fetchCallLogDetails = async () => {
    try {
      setLoading(true);
      const response = await dispatch(fetchCallLogDetail(callLogId, workspaceId));
      const processedData = buildCallLogDetail(response);
      setTranscriptDetail(processedData);
    } catch (error) {
      console.error("Failed to fetch call log details:", error);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const availableSections = useMemo(
    () => ({
      calldata:
        (variableValues && Object.keys(variableValues).length > 0) ||
        (structuredData && Object.keys(structuredData).length > 0),
      timeline: callLogs?.length > 0,
      calllogs: !!(finalTranscriptUrl && transcript?.length > 0),
    }),
    [callLogs, variableValues, structuredData, finalTranscriptUrl, transcript],
  );

  const handleCopyClick = async () => {
    const workspace = encrypt(localStorage.getItem("workspace"));
    const history = encrypt(callLogId);
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/public-history?workspace=${workspace}&history=${history}`;

    if (shortLink) {
      try {
        await navigator.clipboard.writeText(shortLink);
        toast.success("Link has been copied");
      } catch {
        toast.error("Failed to copy the link.");
      }
      return;
    }

    try {
      const res = await dispatch(shortLinkApi(link));
      const publicUrl = res?.data || link;
      await navigator.clipboard.writeText(publicUrl);
      toast.success("Link has been copied");
    } catch (err) {
      console.warn("Failed to copy: ", err);
      try {
        await navigator.clipboard.writeText(link);
        toast.success("Link has been copied");
      } catch {
        toast.error("Failed to copy the link.");
      }
    }
  };

  useEffect(() => {
    if (callLogId) fetchCallLogDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [callLogId]);

  const hasEvaluation =
    success_evaluation !== null && success_evaluation !== undefined;
  const isSuccess = success_evaluation === true;

  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent
        side="right"
        hideClose
        className="w-full max-w-3xl sm:max-w-3xl bg-card flex flex-col p-0 gap-0"
      >
        {/* ── Header ───────────────────────────────────────────────── */}
        <div
          className={cn(
            "flex items-center justify-between gap-3 px-5 py-4 border-b border-border flex-none",
            hasEvaluation && isSuccess && "bg-green-500/10",
            hasEvaluation && !isSuccess && "bg-red-500/10",
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <SheetTitle className="text-sm font-semibold text-foreground leading-tight">
                Call Log
              </SheetTitle>
              {hasEvaluation && (
                <p
                  className={cn(
                    "text-xs mt-0.5 font-medium",
                    isSuccess ? "text-green-600" : "text-red-600",
                  )}
                >
                  {isSuccess ? "Successful" : "Unsuccessful"}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            {callLogIds.length > 0 && (
              <div className="flex items-center gap-0.5 mr-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handlePrevious}
                  disabled={callNavigation.isFirst || loading || linkLoader}
                  aria-label="Previous call log"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleNext}
                  disabled={callNavigation.isLast || loading || linkLoader}
                  aria-label="Next call log"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleCopyClick}
              disabled={linkLoader || loading}
              aria-label="Copy share link"
            >
              {linkLoader ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Close panel"
              >
                <X className="h-4 w-4" />
              </Button>
            </SheetClose>
          </div>
        </div>

        {/* ── Loading ──────────────────────────────────────────────── */}
        {loading && (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-7 w-7 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">
                Loading call details…
              </p>
            </div>
          </div>
        )}

        {/* ── Tabs ─────────────────────────────────────────────────── */}
        {!loading && (
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="flex flex-col flex-1 overflow-hidden"
          >
            <div className="px-5 pt-3 flex-none border-b border-border">
              <TabsList className="flex w-full gap-1 p-1 bg-muted/40 rounded-lg h-auto mb-3">
                <TabsTrigger
                  value="overview"
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm rounded-md h-auto data-[state=active]:bg-background data-[state=active]:shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="calldata"
                  disabled={!availableSections.calldata}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm rounded-md h-auto data-[state=active]:bg-background data-[state=active]:shadow-sm disabled:opacity-40"
                >
                  <Database className="w-3.5 h-3.5" />
                  Call Data
                </TabsTrigger>
                <TabsTrigger
                  value="timeline"
                  disabled={!availableSections.timeline}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm rounded-md h-auto data-[state=active]:bg-background data-[state=active]:shadow-sm disabled:opacity-40"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Timeline
                </TabsTrigger>
                {availableSections.calllogs && (
                  <TabsTrigger
                    value="calllogs"
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm rounded-md h-auto data-[state=active]:bg-background data-[state=active]:shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Call Logs
                  </TabsTrigger>
                )}
              </TabsList>
            </div>

            {recordingUrl && (
              <div className="px-5 pt-3 pb-0 flex-none">
                <CallRecordingSection recordingUrl={recordingUrl} />
              </div>
            )}

            <div className="flex-1 overflow-hidden">
              <ScrollArea key={activeTab} className="h-full">
                <div className="p-5">
                  <TabsContent value="overview" className="mt-0">
                    <OverviewTab
                      summary={summary}
                      transcript={finalTranscript ?? transcript}
                    />
                  </TabsContent>
                  <TabsContent value="calldata" className="mt-0">
                    <CallDataTab
                      variableValues={variableValues}
                      structuredData={structuredData}
                      processedData={processedData}
                      outcome={outcome}
                    />
                  </TabsContent>
                  <TabsContent value="timeline" className="mt-0">
                    <TimelineTab callLogs={callLogs} />
                  </TabsContent>
                  {availableSections.calllogs && (
                    <TabsContent value="calllogs" className="mt-0">
                      <TranscriptTab transcript={transcript} />
                    </TabsContent>
                  )}
                </div>
              </ScrollArea>
            </div>
          </Tabs>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default TranscriptSidebar;
