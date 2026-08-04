import { useFileAttachContext } from "@/features/whatsappAssistant/contexts/FileAttachContext";
import { ATTACH_ITEMS } from "@/features/whatsappAssistant/utils/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Plus } from "lucide-react";

const AttachPopup = ({ disabled = false }) => {
  const { inputRefs } = useFileAttachContext();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button
          type="button"
          disabled={disabled}
          className="w-8 h-8 rounded-full cursor-pointer flex items-center justify-center border transition-colors disabled:opacity-30 border-border bg-muted text-muted-foreground hover:bg-accent data-[state=open]:border-primary/30 data-[state=open]:bg-primary/10 data-[state=open]:text-primary"
        >
          <Plus className="w-5 h-5 transition-transform duration-200 [[data-state=open]_&]:rotate-45" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        className="w-52 rounded-2xl py-1.5"
      >
        {ATTACH_ITEMS.map((item) => (
          <DropdownMenuItem
            key={item.key}
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium cursor-pointer"
            onClick={() => inputRefs[item.key]?.current?.click()}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: item.bg }}
            >
              <item.icon
                className="w-[18px] h-[18px]"
                style={{ color: item.color }}
              />
            </div>
            <span>{item.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AttachPopup;
