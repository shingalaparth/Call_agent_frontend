import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";
import {
  ArrowRight,
  Edit,
  Loader2,
  MoreVertical,
  Phone,
  PowerOff,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { routes } from "@/app/routes/paths";
import { deactivateWhatsappAssistantAPI } from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import DeleteWhatsAppAssistantModal from "@/features/whatsappAssistant/components/DeleteWhatsAppAssistantModal";

// ---------------------------------------------------------------------------
// Card Menu — Deactivate, Edit, Delete
// ---------------------------------------------------------------------------
const WhatsAppCardMenu = ({ assistant }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [deactivating, setDeactivating] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleDeactivate = async (e) => {
    e.stopPropagation();
    setDeactivating(true);
    await dispatch(deactivateWhatsappAssistantAPI(assistant._id));
    setDeactivating(false);
    setOpen(false);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setOpen(false);
    navigate(routes.wk.whatsappAssistant.edit(assistant._id));
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setOpen(false);
    setDeleteModalOpen(true);
  };

  return (
    <>
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-44"
        onClick={(e) => e.stopPropagation()}
      >
        <DropdownMenuItem onClick={handleDeactivate} disabled={deactivating}>
          {deactivating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <PowerOff className="mr-2 h-4 w-4" />
          )}
          {assistant.isActive ? "Deactivate" : "Activate"}
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleEdit}>
          <Edit className="mr-2 h-4 w-4" />
          Edit
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleDelete}
          className="text-destructive focus:text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <DeleteWhatsAppAssistantModal
      open={deleteModalOpen}
      setOpen={setDeleteModalOpen}
      assistant={assistant}
    />
    </>
  );
};

// ---------------------------------------------------------------------------
// WhatsApp Assistant Card
// ---------------------------------------------------------------------------
const WhatsAppAssistantCard = ({ assistant }) => {
  const navigate = useNavigate();
  const avatarStyle = getAvatarStyle(assistant.name || "");
  const initials = getInitials(assistant.name || "");

  const phoneNumber = assistant.phoneNumber?.phoneNumber ?? null;

  const isActive = assistant.isActive !== false;

  return (
    <div className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md flex flex-col">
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
          </div>
        </div>

        <WhatsAppCardMenu assistant={assistant} />
      </div>

      {/* Info row: phone number + status */}
      <div className="flex items-stretch gap-0 mb-5 rounded-lg border border-border overflow-hidden">
        <ShowToolTip tooltipContent={phoneNumber || "No number configured"}>
          <div className="flex items-center gap-2 flex-1 min-w-0 px-3 py-2.5 bg-primary/5">
            <Phone className="w-3 h-3 text-primary flex-shrink-0" />
            <span className="text-xs font-medium text-card-foreground truncate">
              {phoneNumber || (
                <span className="text-muted-foreground italic">No number</span>
              )}
            </span>
          </div>
        </ShowToolTip>

        <div className="w-px self-stretch bg-border flex-shrink-0" />

        <div className="flex items-center px-3 py-2.5 gap-1.5 flex-shrink-0">
          <span
            className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${
              isActive ? "bg-green-500" : "bg-muted-foreground"
            }`}
          />
          <span className="text-xs font-medium text-card-foreground">
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>
      </div>

      <Button
        variant="default"
        className="w-full gap-2 mt-auto"
        onClick={() => navigate(routes.wk.whatsappAssistant.details(assistant._id))}
      >
        Open Assistant
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default WhatsAppAssistantCard;
