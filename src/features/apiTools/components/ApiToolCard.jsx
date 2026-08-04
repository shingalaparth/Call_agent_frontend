import { METHOD_STYLES } from "@/features/apiTools/utils/constants";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { getAvatarStyle, getInitials } from "@/shared/utils/cardHelpers";
import { Edit, MoreVertical, Trash2, Unplug, Zap } from "lucide-react";
import { useState } from "react";
import { FiLoader } from "react-icons/fi";

const ApiToolCard = ({ tool, togglingId, onEdit, onToggle, onDelete }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const avatarStyle = getAvatarStyle(tool.name || "");
  const initials = getInitials(tool.name || "");
  const method = tool.config?.method?.toLowerCase() || "post";
  const paramsCount = tool.config?.body?.properties?.length ?? 0;
  const headersCount = tool.config?.headers?.length ?? 0;
  const isToggling = togglingId === tool._id;

  const handleEdit = (e) => {
    e.stopPropagation();
    setMenuOpen(false);
    onEdit(tool);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setMenuOpen(false);
    onDelete(tool);
  };

  return (
    <div className="relative p-5 rounded-xl text-card-foreground bg-card border border-border transition-all duration-200 hover:border-primary/30 hover:shadow-md flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 border"
            style={avatarStyle}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <ShowToolTip tooltipContent={tool.name}>
              <p className="font-semibold text-base leading-tight truncate">
                {tool.name}
              </p>
            </ShowToolTip>
          </div>
        </div>

        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 flex-shrink-0"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-40"
            onClick={(e) => e.stopPropagation()}
          >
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
      </div>

      <ShowToolTip tooltipContent={tool.config?.description}>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed cursor-default min-h-[2.5rem]">
          {tool.config?.description || "No description"}
        </p>
      </ShowToolTip>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <Badge
          className={`text-xs font-mono font-bold border ${
            METHOD_STYLES[method] ?? METHOD_STYLES.post
          }`}
        >
          {method.toUpperCase()}
        </Badge>
        <Badge variant="outline" className="text-xs text-muted-foreground">
          {paramsCount} param{paramsCount !== 1 ? "s" : ""}
        </Badge>
        <Badge variant="outline" className="text-xs text-muted-foreground">
          {headersCount} header{headersCount !== 1 ? "s" : ""}
        </Badge>
      </div>

      {tool.isActive ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onToggle(tool)}
          disabled={isToggling}
          className="mt-auto w-full bg-red-500/10 text-red-500 border-red-500/30 hover:bg-red-500/20"
        >
          {isToggling ? (
            <FiLoader className="animate-spin w-3.5 h-3.5 mr-1.5" />
          ) : (
            <Unplug className="w-3.5 h-3.5 mr-1.5" />
          )}
          Disconnect
        </Button>
      ) : (
        <Button
          size="sm"
          onClick={() => onToggle(tool)}
          disabled={isToggling}
          className="mt-auto w-full"
        >
          {isToggling ? (
            <FiLoader className="animate-spin w-3.5 h-3.5 mr-1.5" />
          ) : (
            <Zap className="w-3.5 h-3.5 mr-1.5" />
          )}
          Connect
        </Button>
      )}
    </div>
  );
};

export default ApiToolCard;
