import StageBadge from "@/features/whatsappAssistant/components/StageBadge";
import {
  formatSessionDate,
  getStageColor,
} from "@/features/whatsappAssistant/utils/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Input } from "@/shared/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  LayoutTemplate,
  MessageCircle,
  Search,
  SlidersHorizontal,
  User,
} from "lucide-react";

const SessionSkeleton = () => (
  <div className="p-3 rounded-xl animate-pulse">
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-full bg-muted" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 rounded-full w-24 bg-muted" />
        <div className="h-2.5 rounded-full w-16 bg-muted" />
      </div>
    </div>
  </div>
);

const SessionListPanel = ({
  sessions,
  sessionsLoading,
  totalPages,
  currentPage,
  searchQuery,
  stageList,
  activeStage,
  selectedSession,
  onSessionClick,
  onPageChange,
  onSearchChange,
  onStageChange,
  onOpenTemplate,
  mobileVisible = true,
}) => {
  return (
    <div
      className={`flex-col h-full border-r border-border flex-shrink-0 w-full md:w-72 bg-card ${
        mobileVisible ? "flex" : "hidden md:flex"
      }`}
    >
      {/* Search + filter */}
      <div className="px-3 h-14 border-b border-border flex items-center">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by number..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 h-8 text-sm"
            />
          </div>

          <button
            title="Send template to a number"
            onClick={onOpenTemplate}
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border transition-colors bg-muted border-border text-muted-foreground hover:bg-muted/80"
          >
            <LayoutTemplate className="w-3.5 h-3.5" />
          </button>

          {stageList.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  title="Filter by stage"
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border transition-colors bg-muted border-border text-muted-foreground"
                  style={(() => {
                    if (!activeStage) return undefined;
                    const si = stageList.find((s) => s.name === activeStage);
                    const c = getStageColor(si?.colorIndex ?? 0);
                    return {
                      color: c.solid,
                      borderColor: c.border,
                      background: c.bg,
                    };
                  })()}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[170px] p-1.5">
                <DropdownMenuLabel className="text-[10px] uppercase tracking-widest font-bold px-2 pb-1 text-muted-foreground">
                  Filter by stage
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => onStageChange(null)}
                  className={`rounded-lg cursor-pointer text-xs font-medium ${
                    !activeStage ? "font-bold" : ""
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current mr-2 opacity-40 flex-shrink-0" />
                  All sessions
                </DropdownMenuItem>
                {stageList.map((stage) => {
                  const c = getStageColor(stage.colorIndex);
                  const isSelected = activeStage === stage.name;
                  return (
                    <DropdownMenuItem
                      key={stage.name}
                      onSelect={() =>
                        onStageChange(isSelected ? null : stage.name)
                      }
                      style={
                        isSelected
                          ? { backgroundColor: c.bg, color: c.text }
                          : {}
                      }
                      className="rounded-lg cursor-pointer text-xs font-medium"
                    >
                      <span
                        className="w-2 h-2 rounded-full mr-2 flex-shrink-0"
                        style={{ backgroundColor: c.solid }}
                      />
                      {stage.name}
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {sessionsLoading ? (
          <div className="p-2 space-y-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <SessionSkeleton key={i} />
            ))}
          </div>
        ) : sessions.length > 0 ? (
          <div className="p-2 space-y-1">
            {sessions.map((session) => (
              <div
                key={session._id}
                onClick={() => onSessionClick(session)}
                className={`p-3 rounded-xl border cursor-pointer transition-colors relative overflow-hidden active:scale-[0.98] ${
                  selectedSession?._id === session._id
                    ? "bg-primary/10 border-primary/30"
                    : "bg-transparent border-transparent hover:bg-muted/50"
                }`}
              >
                {selectedSession?._id === session._id && (
                  <div className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-primary" />
                )}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-muted border border-border">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-medium truncate text-foreground">
                        {session.to_number}
                      </span>
                      <span className="text-[10px] flex-shrink-0 text-muted-foreground">
                        {formatSessionDate(
                          session.updated_at || session.created_at,
                        )}
                      </span>
                    </div>
                    {session.stage && (
                      <StageBadge
                        stageName={session.stage}
                        stageList={stageList}
                        className="mt-1"
                      />
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0 opacity-30 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        ) : searchQuery ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-muted">
              <Search className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">No results</p>
            <p className="text-xs mt-1 text-muted-foreground">
              No sessions match &ldquo;{searchQuery}&rdquo;
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-primary/10">
              <MessageCircle className="w-5 h-5 text-primary opacity-50" />
            </div>
            <p className="text-sm font-medium text-foreground">No sessions</p>
            <p className="text-xs mt-1 text-muted-foreground">
              No conversations found
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && !sessionsLoading && (
        <div className="px-3 h-16 border-t border-border flex items-center justify-between flex-shrink-0 bg-muted/30">
          <button
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="h-10 w-10 rounded-lg flex items-center justify-center border border-border bg-card text-muted-foreground disabled:opacity-30 transition-colors hover:bg-muted"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-muted-foreground">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="h-10 w-10 rounded-lg flex items-center justify-center border border-border bg-card text-muted-foreground disabled:opacity-30 transition-colors hover:bg-muted"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SessionListPanel;
