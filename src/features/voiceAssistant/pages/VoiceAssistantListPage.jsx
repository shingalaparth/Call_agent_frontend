import { routes } from "@/app/routes/paths";
import VoiceAssistantCloneModal from "@/features/voiceAssistant/components/VoiceAssistantCloneModal";
import { fetchVoiceAssistantListAPI } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import { VARIANTS } from "@/features/voiceAssistant/utils/constants";
import { copyAssistantPublicUrl } from "@/features/voiceAssistant/utils/voiceAssistantHelpers";
import CardSkeleton from "@/shared/components/CardSkeleton";
import EntitySearchInput from "@/shared/components/EntitySearchInput";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { ASSISTANT_PERMISSION } from "@/shared/constants/roles";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";
import { Badge } from "@/shared/ui/badge";
import { SYSTEM_DEFAULT_PROVIDER } from "@/features/numberPool/utils/constants";
import { ArrowRight, Copy, Link, Loader2, Mic, MoreVertical, PhoneIncoming, PhoneOutgoing, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";

// ---------------------------------------------------------------------------
// Card Menu — Copy URL + Clone only
// ---------------------------------------------------------------------------
const AssistantCardMenu = ({ assistant }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [openCloneModal, setOpenCloneModal] = useState(false);
  const [copyUrlLoading, setCopyUrlLoading] = useState(false);

  const handleCopyUrl = async (e) => {
    e.stopPropagation();
    setCopyUrlLoading(true);
    await copyAssistantPublicUrl(assistant._id, dispatch);
    setCopyUrlLoading(false);
    setOpen(false);
  };

  return (
    <>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40" onClick={(e) => e.stopPropagation()}>
          <DropdownMenuItem onClick={handleCopyUrl} disabled={copyUrlLoading}>
            {copyUrlLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Link className="mr-2 h-4 w-4" />
            )}
            Copy URL
          </DropdownMenuItem>
          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setOpen(false); setOpenCloneModal(true); }}>
            <Copy className="mr-2 h-4 w-4" />
            Clone
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <VoiceAssistantCloneModal
        isOpen={openCloneModal}
        onClose={() => setOpenCloneModal(false)}
        assistantId={assistant._id}
      />
    </>
  );
};

// ---------------------------------------------------------------------------
// Assistant Card
// ---------------------------------------------------------------------------
const AssistantCard = ({ assistant, onView }) => {
  const avatarStyle = getAvatarStyle(assistant.name);
  const initials = getInitials(assistant.name);

  const variant = VARIANTS.find((v) => v.id === assistant?.variant?.type);
  const voice = assistant?.agent?.identity?.voice;
  const inboundNumber = assistant?.telephony?.inbound?.number ?? null;
  const outboundNumber = assistant?.telephony?.outbound?.number ?? assistant?.telephony?.number ?? null;

  const phoneRows = [
    inboundNumber && { icon: PhoneIncoming, number: inboundNumber, label: "Inbound", provider: assistant?.telephony?.inbound?.provider },
    outboundNumber && { icon: PhoneOutgoing, number: outboundNumber, label: "Outbound", provider: assistant?.telephony?.outbound?.provider },
  ].filter(Boolean);

  return (
    <div
      className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md cursor-pointer group flex flex-col"
      onClick={() => onView(assistant)}
    >
      {/* Header: avatar + name + menu */}
      <div className="flex items-start justify-between gap-2 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 border"
            style={avatarStyle}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <ShowToolTip tooltipContent={assistant.name}>
              <p className="font-semibold text-base leading-tight truncate">
                {assistant.name}
              </p>
            </ShowToolTip>
            {variant ? (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <span>{variant.icon}</span>
                <span className="truncate">{variant.title}</span>
              </span>
            ) : (
              <span className="text-xs text-muted-foreground mt-0.5">Voice Assistant</span>
            )}
          </div>
        </div>

        <AssistantCardMenu assistant={assistant} />
      </div>

      {/* Voice + Phone — single row, split by divider */}
      <div className="flex items-stretch gap-0 mb-5 rounded-lg border border-border overflow-hidden">
        <ShowToolTip tooltipContent={voice || "No voice configured"}>
          <div className="flex items-center gap-2 flex-1 min-w-0 px-3 py-2.5 bg-primary/5">
            <Mic className="w-3 h-3 text-primary flex-shrink-0" />
            <span className="text-xs font-medium text-card-foreground truncate">
              {voice || <span className="text-muted-foreground italic">No voice</span>}
            </span>
          </div>
        </ShowToolTip>

        <div className="w-px self-stretch bg-border flex-shrink-0" />

        <div className="flex flex-col flex-1 min-w-0 divide-y divide-border">
          {phoneRows.length > 0 ? phoneRows.map(({ icon: Icon, number, label, provider }) => {
            const isDefault = provider === SYSTEM_DEFAULT_PROVIDER;
            return (
              <ShowToolTip key={label} tooltipContent={`${label}: ${number}${isDefault ? " (Default)" : ""}`}>
                <div className="flex items-center gap-2 min-w-0 px-3 py-2">
                  <Icon className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                  <span className={`text-xs truncate ${isDefault ? "text-muted-foreground italic" : "font-medium text-card-foreground"}`}>
                    {number}
                  </span>
                  {isDefault && (
                    <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4 flex-shrink-0">
                      Default
                    </Badge>
                  )}
                </div>
              </ShowToolTip>
            );
          }) : (
            <div className="flex items-center gap-2 min-w-0 px-3 py-2.5">
              <PhoneOutgoing className="w-3 h-3 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground italic">No number</span>
            </div>
          )}
        </div>
      </div>

      {/* Primary CTA */}
      <Button
        variant="default"
        aria-label={`View ${assistant.name}`}
        className="w-full gap-2"
        onClick={(e) => {
          e.stopPropagation();
          onView(assistant);
        }}
      >
        Open Assistant
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const VoiceAssistantListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);

  const { voiceAssistantList } = useSelector((state) => state.voiceAssistant);
  const isLoading = voiceAssistantList?.loading;

  useEffect(() => {
    const role = localStorage.getItem("role");
    setUserRole(role);
    dispatch(
      fetchVoiceAssistantListAPI({
        select: {
          "agent.identity.voice": 1,
          direction: 1,
          telephony: 1,
          "variant.type": 1,
        },
      }),
    );
  }, [dispatch]);

  const onView = (assistant) => {
    navigate(routes.wk.voiceAssistant.details(assistant?._id));
  };

  const isEmpty = !isLoading && voiceAssistantList?.data?.length === 0;

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Voice Assistants</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your AI voice assistants
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <EntitySearchInput
            items={voiceAssistantList?.data ?? []}
            onSelect={onView}
            placeholder="Search assistants…"
          />
          {ASSISTANT_PERMISSION.includes(userRole) && (
            <Button asChild className="flex items-center gap-2">
              <RouterLink to={routes.wk.voiceAssistant.create}>
                <Plus className="h-4 w-4" />
                New Assistant
              </RouterLink>
            </Button>
          )}
        </div>
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} extraRows={1} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Mic className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No voice assistants yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Create your first voice assistant to start handling calls and campaigns.
            </p>
          </div>
          {ASSISTANT_PERMISSION.includes(userRole) && (
            <Button asChild className="flex items-center gap-2 mt-2">
              <RouterLink to={routes.wk.voiceAssistant.create}>
                <Plus className="h-4 w-4" />
                New Assistant
              </RouterLink>
            </Button>
          )}
        </div>
      )}

      {/* Assistant grid */}
      {!isLoading && voiceAssistantList?.data?.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {voiceAssistantList.data.map((assistant) => (
            <AssistantCard
              key={assistant._id || assistant.slug}
              assistant={assistant}
              onView={onView}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VoiceAssistantListPage;
