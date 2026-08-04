import { routes } from "@/app/routes/paths";
import DeleteVoiceAssistantModal from "@/features/voiceAssistant/components/DeleteVoiceAssistantModal";
import VoiceAssistantCloneModal from "@/features/voiceAssistant/components/VoiceAssistantCloneModal";
import { copyAssistantPublicUrl } from "@/features/voiceAssistant/utils/voiceAssistantHelpers";
import { Button } from "@/shared/ui/button";
import toast from "@/shared/utils/toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  ClipboardCopy,
  Copy,
  Link,
  Loader2,
  Logs,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const VoiceAssistantSettings = ({ formData, isCustom }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [openCloneModal, setOpenCloneModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [copyUrlLoading, setCopyUrlLoading] = useState(false);

  const handleViewCallLogs = () => {
    const encodedId = encodeURIComponent(formData._id);
    navigate(`${routes.wk.callLogs}?assistant=${encodedId}`);
  };

  const handleCopyUrl = async () => {
    setCopyUrlLoading(true);
    await copyAssistantPublicUrl(formData._id, dispatch);
    setCopyUrlLoading(false);
  };

  const handleCopySystemPrompt = async () => {
    try {
      await navigator.clipboard.writeText(formData.agent?.systemPrompt || "");
      toast.success("System prompt copied to clipboard!");
    } catch {
      toast.error("Failed to copy system prompt");
    }
  };

  return (
    <>
      <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={handleViewCallLogs}>
            <Logs className="mr-2 h-4 w-4" />
            Call Logs
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleCopyUrl} disabled={copyUrlLoading}>
            {copyUrlLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Link className="mr-2 h-4 w-4" />
            )}
            Copy URL
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => { setDropdownOpen(false); setOpenCloneModal(true); }}>
            <Copy className="mr-2 h-4 w-4" />
            Clone
          </DropdownMenuItem>
          {isCustom && (
            <DropdownMenuItem
              onClick={handleCopySystemPrompt}
              disabled={!formData.agent?.systemPrompt}
            >
              <ClipboardCopy className="mr-2 h-4 w-4" />
              Copy Prompt
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => { setDropdownOpen(false); setOpenDeleteModal(true); }}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4 text-destructive" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <VoiceAssistantCloneModal
        isOpen={openCloneModal}
        onClose={() => setOpenCloneModal(false)}
        assistantId={formData._id}
      />

      {openDeleteModal && (
        <DeleteVoiceAssistantModal
          assistantData={formData}
          setOpen={setOpenDeleteModal}
        />
      )}
    </>
  );
};

export default VoiceAssistantSettings;
