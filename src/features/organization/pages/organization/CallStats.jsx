import { fetchCallStatsData } from "@/features/admin/store/adminSlice";
import CallStatsSummary from "@/features/admin/components/CallStatsSummary";
import CallLogsTable from "@/features/callLogs/components/CallLogsTable";
import CallFunnel from "@/shared/components/funnel/CallFunnel";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";

const OrgCallStatsPage = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.admin.callStatsData);
  const orgId = localStorage.getItem("organization");

  useEffect(() => {
    if (!orgId) return;
    dispatch(
      fetchCallStatsData({
        organizationId: orgId,
        startDate: moment()
          .subtract(30, "days")
          .startOf("day")
          .format("YYYY-MM-DD"),
        endDate: moment().endOf("day").format("YYYY-MM-DD"),
      }),
    );
  }, [dispatch, orgId]);

  return (
    <div className="h-full overflow-y-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Call Stats</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Funnel analytics for total, completed, engaged and successful calls
          (last 30 days)
        </p>
      </div>

      <CallStatsSummary data={data} loading={loading} />

      <CallFunnel data={data} loading={loading} />

      <CallLogsTable orgMode />
    </div>
  );
};

export default OrgCallStatsPage;
