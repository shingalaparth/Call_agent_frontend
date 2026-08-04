import CallRecordingSection from "@/features/callLogs/components/CallRecordingSection";
import CallDataTab from "@/features/callLogs/components/transcriptSidebar/CallDataTab";
import OverviewTab from "@/features/callLogs/components/transcriptSidebar/OverviewTab";
import TimelineTab from "@/features/callLogs/components/transcriptSidebar/TimelineTab";
import TranscriptTab from "@/features/callLogs/components/transcriptSidebar/TranscriptTab";
import { buildCallLogDetail } from "@/features/callLogs/utils/buildCallLogDetail";
import { fetchPublicHistoryDetails } from "@/features/campaign/store/campaignSlice";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import {
  CheckCircle,
  Clock,
  Database,
  FileText,
  Loader,
  MessageSquare,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const PublicHistoryPage = () => {
  const dispatch = useDispatch();
  const search = window.location.search;

  const { publicHistory } = useSelector((state) => state.campaign);
  const [transcriptDetail, setTranscriptDetail] = useState(null);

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

  useEffect(() => {
    if (search) {
      dispatch(fetchPublicHistoryDetails(search));
    }
  }, [dispatch, search]);

  useEffect(() => {
    if (publicHistory?.data) {
      const processedData = buildCallLogDetail(publicHistory.data);
      setTranscriptDetail(processedData);
    }
  }, [publicHistory?.data]);

  // Count available sections for tab indicators
  const availableSections = useMemo(
    () => ({
      overview: !!(summary || transcript?.length > 0),
      timeline: callLogs?.length > 0,
      calldata:
        (variableValues && Object.keys(variableValues).length > 0) ||
        (structuredData && Object.keys(structuredData).length > 0),
      calllogs: !!(finalTranscriptUrl && transcript?.length > 0),
    }),
    [
      summary,
      transcript,
      callLogs,
      variableValues,
      structuredData,
      finalTranscriptUrl,
    ],
  );

  useEffect(() => {
    if (!availableSections[activeTab]) {
      const first =
        ["overview", "calldata", "timeline"].find(
          (t) => availableSections[t],
        ) || "overview";
      setActiveTab(first);
    }
  }, [transcriptDetail, availableSections, activeTab]);

  // Loading State
  if (publicHistory.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">
            Loading call details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-background flex flex-col items-center">
      <div className="h-full w-full flex flex-col overflow-hidden">
        {/* Header */}
        <div
          className={`flex items-center justify-between p-6 border-b border-border bg-card ${
            success_evaluation ? "bg-green-600/30" : "bg-red-600/30"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Call Detail</h2>
              <p className="text-sm text-muted-foreground">
                Success evaluation: {success_evaluation ? "True" : "False"}
              </p>
            </div>
          </div>

          <h1 className="text-5xl font-bold text-foreground text-center">
            Voice <span className="highlights">Agents</span>
          </h1>
        </div>

        {/* Tabs Navigation */}
        {!publicHistory.loading && transcriptDetail && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 flex flex-col min-h-0 px-6 pt-4">
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full h-full flex flex-col"
              >
                <TabsList
                  className={`grid w-full bg-muted/30 ${
                    availableSections.calllogs ? "grid-cols-4" : "grid-cols-3"
                  }`}
                >
                  <TabsTrigger
                    value="overview"
                    className="flex items-center gap-2 data-[state=active]:bg-background"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">Overview</span>
                  </TabsTrigger>

                  <TabsTrigger
                    value="calldata"
                    disabled={!availableSections.calldata}
                    className="flex items-center gap-2 data-[state=active]:bg-background disabled:opacity-50"
                  >
                    <Database className="w-4 h-4" />
                    <span className="hidden sm:inline">Call Data</span>
                  </TabsTrigger>

                  <TabsTrigger
                    value="timeline"
                    disabled={!availableSections.timeline}
                    className="flex items-center gap-2 data-[state=active]:bg-background disabled:opacity-50"
                  >
                    <Clock className="w-4 h-4" />
                    <span className="hidden sm:inline">Timeline</span>
                  </TabsTrigger>
                  {availableSections.calllogs && (
                    <TabsTrigger
                      value="calllogs"
                      className="flex items-center gap-2 data-[state=active]:bg-background"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span className="hidden sm:inline">Call Logs</span>
                    </TabsTrigger>
                  )}
                </TabsList>

                {recordingUrl && (
                  <div className="mt-3 px-6">
                    <CallRecordingSection recordingUrl={recordingUrl} />
                  </div>
                )}

                {/* Tab Content */}
                <div className="flex-1 overflow-hidden mt-4">
                  <ScrollArea className="h-full">
                    <div className="p-6 pt-0 pb-20">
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
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicHistoryPage;
