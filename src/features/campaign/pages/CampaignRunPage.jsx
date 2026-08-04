import { routes } from "@/app/routes/paths";
import TranscriptSidebar from "@/features/callLogs/components/TranscriptSidebar";
import CampaignHistoryDrawer from "@/features/campaign/components/CampaignHistoryDrawer";
import AbortedContactsTable from "@/features/campaign/components/AbortedContactsTable";
import BusyContactsTable from "@/features/campaign/components/BusyContactsTable";
import CampaignCallHistoryTable from "@/features/campaign/components/CampaignCallHistoryTable";
import CampaignContactsTable from "@/features/campaign/components/CampaignContactsTable";
import CampaignDetails from "@/features/campaign/components/CampaignDetails";
import CampaignStats from "@/features/campaign/components/CampaignStats";
import CompletedContactsTable from "@/features/campaign/components/CompletedCallHistoryTable";
import FailedContactsTable from "@/features/campaign/components/FailedContactsTable";
import NoAnswerContactsTable from "@/features/campaign/components/NoAnswerContactsTable";
import RunCampaignSkeleton from "@/features/campaign/components/RunCampaignSkeleton";
import SkipContactsTable from "@/features/campaign/components/SkipContactsTable";
import {
  campaignStatusChange,
  clearCampaignDetail,
  fetchCampaignDetail,
} from "@/features/campaign/store/campaignSlice";
import {
  CALL_STATUS_TABS,
  CAMPAIGN_STATUS,
  campaignStatusBadgeColor,
} from "@/features/campaign/utils/constants";
import { cn } from "@/lib/utils";
import ConfirmActionDialog from "@/shared/components/ConfirmActionDialog";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";
import {
  ArrowLeft,
  Ban,
  CalendarClock,
  Check,
  CheckCircle,
  ChevronDown,
  ClipboardList,
  FastForward,
  History,
  Hourglass,
  PhoneMissed,
  PhoneOff,
  RefreshCw,
  XCircle,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FaCheck, FaPause, FaPlay } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import RescheduledContactsTable from "../components/RescheduledContactsTable";

const ICON_MAP = {
  Hourglass,
  XCircle,
  PhoneOff,
  PhoneMissed,
  FastForward,
  CheckCircle,
  CalendarClock,
  ClipboardList,
  Ban,
};

const COOLDOWN_DURATION = 60;

const RunCampaignPage = () => {
  const { campaignId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { campaignDetailData, completedCallLogsData, callLogsData, campaignContactsData } =
    useSelector((state) => state.campaign);
  const { loading, data: campaign } = campaignDetailData;

  const [isProcessing, setIsProcessing] = useState(false);
  const [localCampaignStatus, setLocalCampaignStatus] = useState(null);
  const [refreshInterval, setRefreshInterval] = useState(2);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [activeTab, setActiveTab] = useState("pending");
  const [confirmAction, setConfirmAction] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedCallLogId, setSelectedCallLogId] = useState(null);
  const [cooldownTimeLeft, setCooldownTimeLeft] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);

  const campaignStatus = useMemo(
    () => (localCampaignStatus || campaign?.status)?.toLowerCase() || CAMPAIGN_STATUS.draft,
    [localCampaignStatus, campaign?.status],
  );

  const callLogIds = useMemo(() => {
    switch (activeTab) {
      case "completed":
        return completedCallLogsData?.data?.results?.map((i) => i._id) || [];
      case "history":
        return callLogsData?.data?.results?.map((i) => i._id) || [];
      case "failed":
      case "busy":
      case "no-answer":
      case "skipped":
      case "rescheduled":
      case "aborted":
        return campaignContactsData?.data?.results?.map((i) => i.historyId) || [];
      default:
        return [];
    }
  }, [activeTab, completedCallLogsData, callLogsData, campaignContactsData]);

  const startCooldown = () => {
    localStorage.setItem(`campaign_cooldown_${campaignId}`, Date.now().toString());
    setCooldownTimeLeft(COOLDOWN_DURATION);
  };

  const handleStartCampaign = async () => {
    setIsProcessing(true);
    try {
      await dispatch(campaignStatusChange(campaignId));
      await dispatch(fetchCampaignDetail(campaignId));
      startCooldown();
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePauseCampaign = async () => {
    setIsProcessing(true);
    try {
      await dispatch(campaignStatusChange(campaignId));
      await dispatch(fetchCampaignDetail(campaignId));
      startCooldown();
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResumeCampaign = async () => {
    setIsProcessing(true);
    try {
      await dispatch(campaignStatusChange(campaignId));
      await dispatch(fetchCampaignDetail(campaignId));
      startCooldown();
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const canEditCampaign =
    campaignStatus === CAMPAIGN_STATUS.draft ||
    campaignStatus === CAMPAIGN_STATUS.completed ||
    campaignStatus === CAMPAIGN_STATUS.paused;

  const openConfirmDialog = (actionType) => {
    setConfirmAction(actionType);
    setIsConfirmOpen(true);
  };

  const getButtonConfig = () => {
    const open = (type) => openConfirmDialog(type);
    switch (campaignStatus) {
      case "draft":
        return {
          text: "Start Campaign",
          icon: <FaPlay className="h-3 w-3" />,
          onClick: () => open("start"),
          colorClass: "bg-green-600 hover:bg-green-700 text-white border-green-700",
        };
      case "play":
        return {
          text: "Pause Campaign",
          icon: <FaPause className="h-3 w-3" />,
          onClick: () => open("pause"),
          colorClass: "bg-orange-500 hover:bg-orange-600 text-white border-orange-600",
        };
      case "paused":
        return {
          text: "Resume Campaign",
          icon: <FaPlay className="h-3 w-3" />,
          onClick: () => open("resume"),
          colorClass: "bg-blue-600 hover:bg-blue-700 text-white border-blue-700",
        };
      case "completed":
        return {
          text: "Completed",
          icon: <FaCheck className="h-3 w-3" />,
          onClick: undefined,
          disabled: true,
          colorClass: "bg-muted text-muted-foreground border-border cursor-not-allowed",
        };
      default:
        return {
          text: "Start Campaign",
          icon: <FaPlay className="h-3 w-3" />,
          onClick: () => open("start"),
          colorClass: "bg-green-600 hover:bg-green-700 text-white border-green-700",
        };
    }
  };

  const buttonConfig = getButtonConfig();

  const handleConfirm = async () => {
    setIsConfirmOpen(false);
    if (confirmAction === "start") await handleStartCampaign();
    else if (confirmAction === "pause") await handlePauseCampaign();
    else if (confirmAction === "resume") await handleResumeCampaign();
  };

  useEffect(() => {
    if (campaignId) dispatch(fetchCampaignDetail(campaignId));
  }, [campaignId, dispatch]);

  useEffect(() => {
    if (campaign?.status) setLocalCampaignStatus(campaign.status);
  }, [campaign?.status]);

  useEffect(() => {
    if (
      refreshInterval === 0 ||
      campaignStatus !== CAMPAIGN_STATUS.play ||
      selectedCallLogId !== null
    )
      return;
    const interval = setInterval(() => {
      dispatch(fetchCampaignDetail(campaignId));
      setRefreshTrigger((p) => p + 1);
    }, refreshInterval * 60 * 1000);
    return () => clearInterval(interval);
  }, [campaignId, campaignStatus, refreshInterval, selectedCallLogId, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearCampaignDetail());
    };
  }, [dispatch]);

  useEffect(() => {
    if (!campaignId) return;
    const updateCooldown = () => {
      const lastActionTime = localStorage.getItem(`campaign_cooldown_${campaignId}`);
      if (lastActionTime) {
        const secondsPassed = Math.floor((Date.now() - parseInt(lastActionTime)) / 1000);
        const remaining = COOLDOWN_DURATION - secondsPassed;
        if (remaining > 0) setCooldownTimeLeft(remaining);
        else {
          setCooldownTimeLeft(0);
          localStorage.removeItem(`campaign_cooldown_${campaignId}`);
        }
      }
    };
    updateCooldown();
    const interval = setInterval(updateCooldown, 1000);
    return () => clearInterval(interval);
  }, [campaignId]);

  if (loading) return <RunCampaignSkeleton />;

  if (!campaign) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-xl font-bold text-foreground mb-2">Campaign Not Found</h2>
          <p className="text-muted-foreground text-sm mb-4">
            {campaignId ? `No campaign found with ID: ${campaignId}` : "No campaign data available"}
          </p>
          <Button onClick={() => navigate(routes.wk.campaign.index)} variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const avatarStyle = getAvatarStyle(campaign.campaign_name);
  const initials = getInitials(campaign.campaign_name);
  const statusClass =
    campaignStatusBadgeColor[campaignStatus] ||
    "bg-slate-500/20 text-slate-500 border-slate-500/30";
  const isRunning = campaign.is_running;
  const isPlay = campaignStatus === CAMPAIGN_STATUS.play;

  const cooldownProgress = cooldownTimeLeft > 0 ? (cooldownTimeLeft / COOLDOWN_DURATION) * 100 : 0;

  return (
    <div className="h-full overflow-y-auto">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-8">
        {/* Left: back + avatar + name */}
        <div className="flex items-center gap-4 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 h-9 w-9"
            onClick={() => navigate(routes.wk.campaign.index)}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>

          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 border"
            style={avatarStyle}
          >
            {initials}
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold text-foreground leading-tight capitalize truncate">
              {campaign.campaign_name}
            </h1>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              {campaign.assistant_id?.name && (
                <span className="text-sm text-muted-foreground truncate">
                  {campaign.assistant_id.name}
                </span>
              )}
              <Badge className={`border text-xs ${statusClass}`}>{campaignStatus}</Badge>
              {isPlay && (
                <Badge
                  className={`border text-xs ${
                    isRunning
                      ? "bg-green-500/20 text-green-500 border-green-500/30"
                      : "bg-yellow-500/20 text-yellow-500 border-yellow-500/30"
                  }`}
                >
                  <Zap className="h-3 w-3 mr-1" />
                  {isRunning ? "Running" : "Queued"}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Right: separate controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* History button */}
          <Button
            variant="outline"
            size="sm"
            className="gap-2 h-9"
            onClick={() => setHistoryOpen(true)}
          >
            <History className="h-3.5 w-3.5" />
            History
          </Button>

          {/* Auto-refresh dropdown — only while playing */}
          {isPlay && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 text-muted-foreground h-9">
                  <RefreshCw className="h-3.5 w-3.5" />
                  {refreshInterval === 0 ? "Off" : `${refreshInterval} min`}
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                {[
                  { label: "Off", value: 0 },
                  { label: "1 min", value: 1 },
                  { label: "2 min", value: 2 },
                  { label: "5 min", value: 5 },
                  { label: "10 min", value: 10 },
                  { label: "30 min", value: 30 },
                ].map((opt) => (
                  <DropdownMenuItem
                    key={opt.value}
                    onClick={() => setRefreshInterval(opt.value)}
                    className="flex items-center gap-2"
                  >
                    <Check
                      className={cn(
                        "h-3.5 w-3.5",
                        refreshInterval === opt.value ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {opt.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Action button */}
          <button
            onClick={buttonConfig.onClick}
            disabled={isProcessing || buttonConfig.disabled || cooldownTimeLeft > 0}
            className={cn(
              "relative overflow-hidden inline-flex items-center gap-2 px-4 h-9 rounded-md text-sm font-medium transition-colors",
              buttonConfig.colorClass,
              (isProcessing || buttonConfig.disabled || cooldownTimeLeft > 0) &&
                "opacity-60 cursor-not-allowed",
            )}
          >
            {cooldownProgress > 0 && (
              <span
                className="absolute inset-y-0 left-0 bg-black/15 pointer-events-none transition-all duration-1000"
                style={{ width: `${cooldownProgress}%` }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {isProcessing ? (
                <>
                  <span className="h-3 w-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  {buttonConfig.icon}
                  {buttonConfig.text}
                  {cooldownTimeLeft > 0 && (
                    <span className="text-xs opacity-70">({cooldownTimeLeft}s)</span>
                  )}
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      {/* ── Stats ──────────────────────────────────────────────────── */}
      <CampaignStats stats={campaign?.phoneNumberCount} />

      {/* ── Details ────────────────────────────────────────────────── */}
      <CampaignDetails campaign={campaign} canEdit={canEditCampaign} />

      {/* ── Tabbed Contact Tables ───────────────────────────────────── */}
      <div className="mt-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Pill-chip tab bar */}
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <TabsList className="inline-flex gap-1 p-1.5 min-w-full h-auto bg-transparent rounded-none">
              {CALL_STATUS_TABS.map((tab) => {
                const IconComponent = ICON_MAP[tab.icon];
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className={cn(
                      "flex items-center gap-1.5 px-3.5 py-2 h-auto rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                      "border border-transparent",
                      tab.text,
                      "data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:bg-muted/50 data-[state=inactive]:hover:border-border",
                      "data-[state=active]:shadow-none",
                      tab.activeBg,
                      tab.activeBorder,
                    )}
                  >
                    {IconComponent && <IconComponent className={cn("h-3.5 w-3.5", tab.text)} />}
                    {tab.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          <TabsContent value="pending" className="mt-3">
            <CampaignContactsTable refreshTrigger={refreshTrigger} />
          </TabsContent>
          <TabsContent value="failed" className="mt-3">
            <FailedContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="busy" className="mt-3">
            <BusyContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="no-answer" className="mt-3">
            <NoAnswerContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="skipped" className="mt-3">
            <SkipContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="completed" className="mt-3">
            <CompletedContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="rescheduled" className="mt-3">
            <RescheduledContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="aborted" className="mt-3">
            <AbortedContactsTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
          <TabsContent value="history" className="mt-3">
            <CampaignCallHistoryTable
              refreshTrigger={refreshTrigger}
              setSelectedCallLogId={setSelectedCallLogId}
            />
          </TabsContent>
        </Tabs>
      </div>

      <ConfirmActionDialog
        open={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        actionType={confirmAction}
        onConfirm={handleConfirm}
      />

      {selectedCallLogId && (
        <TranscriptSidebar
          callLogId={selectedCallLogId}
          callLogIds={callLogIds}
          onCallLogChange={setSelectedCallLogId}
          onClose={() => setSelectedCallLogId(null)}
        />
      )}

      <CampaignHistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        campaignId={campaignId}
      />
    </div>
  );
};

export default RunCampaignPage;
