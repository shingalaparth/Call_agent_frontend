import { getOrganizationListAPI } from "@/features/organization/store/organizationSlice";
import { VARIANTS } from "@/features/voiceAssistant/utils/constants";
import { getAdminWorkspacesByOrgAPI } from "@/features/workspace/store/workspaceSlice";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import { Label } from "@/shared/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { endOfDay, format, startOfDay, subDays } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const AdminDashboardFilters = ({
  onFilterChange,
  workspaceId,
  onWorkspaceChange,
}) => {
  const dispatch = useDispatch();

  const { data: orgData } = useSelector(
    (state) => state.organization.organizationList,
  );
  const { data: workspaceData, loading: workspacesLoading } = useSelector(
    (state) => state.workspace.adminWorkspaceList,
  );

  const organizations = (orgData?.results || orgData || []).filter(
    (org) => !org.archivedAt,
  );
  const workspaces = (
    Array.isArray(workspaceData) ? workspaceData : workspaceData?.results || []
  ).filter((ws) => !ws.archivedAt);

  const [selectedOrg, setSelectedOrg] = useState("all");
  const [internalWorkspace, setInternalWorkspace] = useState("all");
  const [selectedVariantType, setSelectedVariantType] = useState("all");
  const [datePreset, setDatePreset] = useState("today");
  const [dateRange, setDateRange] = useState({
    from: startOfDay(new Date()),
    to: endOfDay(new Date()),
  });
  const [isCustomDateOpen, setIsCustomDateOpen] = useState(false);

  const selectedWorkspace =
    workspaceId !== undefined ? workspaceId : internalWorkspace;
  const setSelectedWorkspace =
    onWorkspaceChange !== undefined ? onWorkspaceChange : setInternalWorkspace;

  const activeOrgId = selectedOrg;

  useEffect(() => {
    dispatch(getOrganizationListAPI());
  }, [dispatch]);

  useEffect(() => {
    if (activeOrgId !== "all") {
      dispatch(getAdminWorkspacesByOrgAPI(activeOrgId));
    }
  }, [dispatch, activeOrgId]);

  useEffect(() => {
    setSelectedWorkspace("all");
  }, [activeOrgId, setSelectedWorkspace]);
  useEffect(() => {
    const payload = {
      startDate: dateRange.from
        ? format(dateRange.from, "yyyy-MM-dd")
        : undefined,
      endDate: dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : undefined,
    };
    if (activeOrgId && activeOrgId !== "all") {
      payload.organizationId = activeOrgId;
    }
    if (selectedWorkspace !== "all")
      payload.workspaceId = selectedWorkspace;
    if (selectedVariantType !== "all")
      payload.assistantType = selectedVariantType;

    onFilterChange(payload);
  }, [
    selectedOrg,
    selectedWorkspace,
    selectedVariantType,
    dateRange,
    onFilterChange,
    activeOrgId,
  ]);

  const handleDatePresetChange = (preset) => {
    setDatePreset(preset);
    const today = new Date();
    switch (preset) {
      case "today":
        setDateRange({ from: startOfDay(today), to: endOfDay(today) });
        break;
      case "yesterday": {
        const y = subDays(today, 1);
        setDateRange({ from: startOfDay(y), to: endOfDay(y) });
        break;
      }
      case "last7days":
        setDateRange({
          from: startOfDay(subDays(today, 7)),
          to: endOfDay(today),
        });
        break;
      case "last30days":
        setDateRange({
          from: startOfDay(subDays(today, 30)),
          to: endOfDay(today),
        });
        break;
      case "custom":
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex flex-wrap items-end gap-4 mb-4">
      {/* Organization */}
      <div className="space-y-1.5 w-[220px]">
        <Label className="text-xs text-muted-foreground">Organization</Label>
        <Select value={selectedOrg} onValueChange={setSelectedOrg}>
          <SelectTrigger className="h-9">
            <SelectValue placeholder="All Organizations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Organizations</SelectItem>
            {organizations.map((org) => (
              <SelectItem key={org._id} value={org._id}>
                {org.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Workspace */}
      <div className="space-y-1.5 w-[220px]">
        <Label className="text-xs text-muted-foreground">Workspace</Label>
        <Select
          value={selectedWorkspace}
          onValueChange={setSelectedWorkspace}
          disabled={activeOrgId === "all" || workspacesLoading}
        >
          <SelectTrigger className="h-9">
            <SelectValue
              placeholder={
                workspacesLoading ? "Loading..." : "All Workspaces"
              }
            />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Workspaces</SelectItem>
            {workspaces.map((ws) => (
              <SelectItem key={ws._id} value={ws._id}>
                {ws.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Assistant Type */}
      <div className="space-y-1.5 w-[220px]">
        <Label className="text-xs text-muted-foreground">Assistant Type</Label>
        <Select
          value={selectedVariantType}
          onValueChange={setSelectedVariantType}
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {VARIANTS.map((v) => (
              <SelectItem key={v.id} value={v.id}>
                {v.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Date Range preset */}
      <div className="space-y-1.5 w-[180px]">
        <Label className="text-xs text-muted-foreground">Date Range</Label>
        <Select value={datePreset} onValueChange={handleDatePresetChange}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="yesterday">Yesterday</SelectItem>
            <SelectItem value="last7days">Last 7 Days</SelectItem>
            <SelectItem value="last30days">Last 30 Days</SelectItem>
            <SelectItem value="custom">Custom Range…</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Custom calendar (visible only when Custom is selected) */}
      {datePreset === "custom" && (
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Custom Date</Label>
          <Popover open={isCustomDateOpen} onOpenChange={setIsCustomDateOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-[260px] justify-start text-left font-normal h-9",
                  !dateRange.from && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateRange.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "LLL dd, y")} –{" "}
                      {format(dateRange.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(dateRange.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={(range) => {
                  if (range) setDateRange(range);
                }}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardFilters;
