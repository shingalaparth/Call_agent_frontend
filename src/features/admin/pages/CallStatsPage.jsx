import AdminDashboardFilters from "@/features/admin/components/AdminDashboardFilters";
import CallStatsSummary from "@/features/admin/components/CallStatsSummary";
import { fetchCallStatsData } from "@/features/admin/store/adminSlice";
import CallFunnel from "@/shared/components/funnel/CallFunnel";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
const CallStatsPage = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.admin.callStatsData);

  const handleFilterChange = useCallback(
    (filters) => {
      dispatch(fetchCallStatsData(filters));
    },
    [dispatch],
  );

  return (
    <div className="h-full overflow-y-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Call Stats</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Funnel analytics for total, completed, engaged and successful calls
        </p>
      </div>

      <AdminDashboardFilters onFilterChange={handleFilterChange} />

      {/* Summary stats */}
      <CallStatsSummary data={data} loading={loading} />

      {/* Funnel */}
      <CallFunnel data={data} loading={loading} />
    </div>
  );
};

export default CallStatsPage;
