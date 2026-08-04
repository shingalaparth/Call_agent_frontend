import CampaignGanttChart from "@/features/admin/components/CampaignGanttChart";
import CampaignsByStatusCards from "@/features/admin/components/CampaignsByStatusCards";
import { fetchCampaignSchedule } from "@/features/admin/store/adminSlice";
import { SCHEDULE_COLORS } from "@/features/admin/utils/constants";
import CallsByStatusCards from "@/features/metrics/components/CallsByStatusCards";
import {
  fetchCallsByStatusData,
  fetchCampaignsByStatusData,
} from "@/features/metrics/store/metricsSlice";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { format, parseISO, subDays } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const getTodayIST = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

// key must match SCHEDULE_COLORS keys
const FILTER_OPTIONS = [
  { key: "draft", apiStatus: "draft", isRunning: null },
  { key: "queued", apiStatus: "play", isRunning: false },
  { key: "running", apiStatus: "play", isRunning: true },
  { key: "paused", apiStatus: "paused", isRunning: null },
  { key: "completed", apiStatus: "completed", isRunning: null },
];

const AdminDashboardPage = () => {
  const dispatch = useDispatch();
  const { loading, data: campaigns } = useSelector(
    (state) => state.admin.campaignSchedule,
  );
  const [scheduleDate, setScheduleDate] = useState(getTodayIST);
  const [callsEndDate, setCallsEndDate] = useState(getTodayIST);
  const [activeFilter, setActiveFilter] = useState(null); // key from FILTER_OPTIONS or null = All

  const activeOption =
    FILTER_OPTIONS.find((o) => o.key === activeFilter) ?? null;

  useEffect(() => {
    dispatch(
      fetchCampaignSchedule({
        date: scheduleDate,
        status: activeOption?.apiStatus ?? null,
      }),
    );
  }, [dispatch, scheduleDate, activeFilter]);

  // calls-by-status uses callsEndDate as the end of a 30-day window
  const callsRange = useMemo(() => {
    const end = parseISO(callsEndDate);
    return {
      startDate: format(subDays(end, 30), "yyyy-MM-dd"),
      endDate: callsEndDate,
    };
  }, [callsEndDate]);

  useEffect(() => {
    dispatch(fetchCallsByStatusData(callsRange));
  }, [dispatch, callsRange]);

  // Campaign stats are a current-state snapshot — no filter, fetch once per page mount.
  useEffect(() => {
    dispatch(fetchCampaignsByStatusData());
  }, [dispatch]);

  // For Running/Queued we get all "play" from API and filter client-side by isRunning
  const visibleCampaigns = useMemo(() => {
    if (!campaigns) return [];
    if (activeOption?.isRunning === null || activeOption === null)
      return campaigns;
    return campaigns.filter((c) => c.isRunning === activeOption.isRunning);
  }, [campaigns, activeOption]);

  const handleFilterClick = (key) => {
    setActiveFilter((prev) => (prev === key ? null : key));
  };

  return (
    <div className="h-full overflow-y-auto space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-sm text-muted-foreground mt-1">
          System-wide reporting and campaign monitoring
        </p>
      </div>

      {/* Calls by status section */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Calls by Status
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Last 30 days ending{" "}
              {format(parseISO(callsEndDate), "MMM dd, yyyy")}
            </p>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-[180px] justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(parseISO(callsEndDate), "MMM dd, yyyy")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={parseISO(callsEndDate)}
                onSelect={(date) =>
                  date && setCallsEndDate(format(date, "yyyy-MM-dd"))
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <CallsByStatusCards />
      </div>

      {/* Campaigns by status */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Campaigns by Status
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Current snapshot across all workspaces — click Paused to see stop
            reasons
          </p>
        </div>
        <CampaignsByStatusCards />
      </div>

      {/* Campaign schedule section */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              24-Hour Campaign Schedule
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              All campaigns active today — current time is centered on load
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Legend chips — double as filters */}
            {FILTER_OPTIONS.map(({ key }) => {
              const colors = SCHEDULE_COLORS[key];
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  onClick={() => handleFilterClick(key)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 cursor-pointer py-1 rounded-full border text-xs font-medium transition-all",
                    isActive
                      ? "border-current"
                      : "border-border bg-transparent text-muted-foreground hover:border-border/80",
                  )}
                  style={
                    isActive
                      ? {
                          color: colors.bar,
                          background: colors.bg,
                          borderColor: colors.bar,
                        }
                      : {}
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: colors.bar }}
                  />
                  {colors.label}
                </button>
              );
            })}

            {/* Date picker */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-[180px] justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(parseISO(scheduleDate), "MMM dd, yyyy")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={parseISO(scheduleDate)}
                  onSelect={(date) =>
                    date && setScheduleDate(format(date, "yyyy-MM-dd"))
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Gantt card */}
        <div className="bg-card border border-border rounded-xl p-5">
          {loading ? (
            <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
              Loading schedule…
            </div>
          ) : (
            <CampaignGanttChart campaigns={visibleCampaigns} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
