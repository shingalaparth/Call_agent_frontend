import { getVoices } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import { LANGUAGES } from "@/features/voiceAssistant/utils/constants";
import { SectionCard } from "@/shared/components/Section";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Badge } from "@/shared/ui/badge";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Info, MessageSquareText, Pause, Play, Sparkles, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const GENDER_AVATAR = {
  female: "/voicewomen.svg",
  male: "/voicemen.svg",
};

const VoiceAssistantIdentity = ({
  assistantName,
  onNameChange,
  selectedVoiceId,
  onVoiceChange,
  icpLanguage,
  onLanguageChange,
  firstMessage,
  onFirstMessageChange,
  endMessage,
  onEndMessageChange,
  readOnly = false,
}) => {
  const audioRef = useRef(null);
  const dispatch = useDispatch();
  const [playingId, setPlayingId] = useState(null);

  const { voices } = useSelector((state) => state.voiceAssistant);

  const togglePreview = (voice) => {
    if (playingId === voice.slug) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }

    audioRef.current?.pause();

    const audio = new Audio(voice.sampleAudio);
    audioRef.current = audio;
    setPlayingId(voice.slug);
    audio.play();

    audio.onended = () => setPlayingId(null);
  };

  useEffect(() => {
    dispatch(getVoices());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      {/* Assistant Name */}
      {!readOnly && (
        <SectionCard
          title="Name your assistant"
          description="Give your assistant a name to identify it in your dashboard."
        >
          <Label className="text-sm font-medium text-foreground">
            Assistant name <span aria-hidden="true" className="text-destructive">*</span>
          </Label>
          <Input
            className="mt-3 h-12 text-base"
            placeholder="e.g. Cart Recovery – Hinglish"
            maxLength={40}
            value={assistantName}
            onChange={(e) => onNameChange(e.target.value)}
          />
        </SectionCard>
      )}

      {/* Voice & Language */}
      <SectionCard
        title="Voice & Language"
        description="Select the language your assistant will speak and the voice customers will hear during calls."
        icon={<Sparkles className="h-5 w-5 text-primary" />}
      >
        <div className="space-y-5">
          {/* Language Context */}
          <div className="pt-4">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-3">
              Language Context <span aria-hidden="true" className="text-destructive">*</span>
              <ShowToolTip
                tooltipContent="Primary language for all conversations."
                side="right"
              >
                <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
              </ShowToolTip>
            </Label>
            <Select value={icpLanguage} onValueChange={onLanguageChange}>
              <SelectTrigger className="h-11 w-full max-w-[320px] text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Voice Selection */}
          <div>
            <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              Voice <span aria-hidden="true" className="text-destructive">*</span>
              <ShowToolTip
                tooltipContent="Your customers will hear this voice on every call."
                side="right"
              >
                <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
              </ShowToolTip>
            </Label>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {voices?.data?.map((voice) => {
                const selected = selectedVoiceId === voice.slug;
                return (
                  <button
                    key={voice.slug}
                    type="button"
                    onClick={() => onVoiceChange(voice.slug)}
                    className={[
                      "group relative flex flex-col rounded-xl border-2 p-5 text-left transition-all",
                      selected
                        ? "border-primary bg-primary/5 shadow-md shadow-primary/15 ring-1 ring-primary/20"
                        : "border-border hover:border-primary/50 hover:bg-muted/30",
                    ].join(" ")}
                  >
                    {/* Avatar */}
                    <div className="relative mb-3 flex items-center gap-3">
                      <div className="relative h-15 w-15 shrink-0 overflow-hidden rounded-full bg-muted">
                        <img
                          src={
                            GENDER_AVATAR[voice.gender] ?? GENDER_AVATAR.male
                          }
                          alt={voice.gender}
                          className="h-full w-full"
                        />
                        {/* Hover play / stop */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePreview(voice);
                          }}
                          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                        >
                          {playingId === voice.slug ? (
                            <Pause className="h-4 w-4 text-white" />
                          ) : (
                            <Play className="h-4 w-4 text-white" />
                          )}
                        </button>
                      </div>

                      <div className="font-semibold text-foreground">
                        {voice.name}
                      </div>
                    </div>

                    {/* Gender badge */}
                    <Badge
                      variant={selected ? "default" : "secondary"}
                      className="text-xs capitalize"
                    >
                      <User className="mr-1 h-3 w-3" />
                      {voice.gender}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Call messages"
        description="Set what the assistant says when a call starts and ends."
        icon={<MessageSquareText className="h-5 w-5 text-primary" />}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="first-message">First message</Label>
            <p className="text-xs text-muted-foreground">
              Spoken when the call connects. Leave blank to use the default greeting.
            </p>
            <Textarea
              id="first-message"
              rows={4}
              value={firstMessage}
              onChange={(e) => onFirstMessageChange(e.target.value)}
              placeholder="e.g. Hi, this is Neha calling from Acme."
              className="resize-y text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end-message">End message</Label>
            <p className="text-xs text-muted-foreground">
              Spoken just before the assistant ends the call.
            </p>
            <Textarea
              id="end-message"
              rows={4}
              value={endMessage}
              onChange={(e) => onEndMessageChange(e.target.value)}
              placeholder="e.g. Thank you for your time. Have a great day!"
              className="resize-y text-sm"
            />
          </div>
        </div>
      </SectionCard>
    </div>
  );
};

export default VoiceAssistantIdentity;
