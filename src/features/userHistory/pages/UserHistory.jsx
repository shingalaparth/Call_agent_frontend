import { routes } from "@/app/routes/paths";
import HistoryStats from "@/features/userHistory/components/HistoryStats";
import TimelineView from "@/features/userHistory/components/TimelineView";
import UserHistorySkeleton from "@/features/userHistory/components/UserHistorySkeleton";
import { userCallHistoryApi } from "@/features/userHistory/store/userHistorySlice";
import { Button } from "@/shared/ui/button";
import { ArrowLeft, Phone } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

const UserHistoryPage = () => {
  const dispatch = useDispatch();
  const { number } = useParams();
  const { userCallHistory } = useSelector((state) => state.userHistory);
  const historyData = userCallHistory?.data;
  const loading = userCallHistory?.loading;

  useEffect(() => {
    if (number) {
      dispatch(userCallHistoryApi(number));
    }
  }, [number, dispatch]);

  if (loading) {
    return <UserHistorySkeleton />;
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Back navigation */}
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="-ml-2 mb-5 text-muted-foreground hover:text-foreground"
      >
        <Link to={routes.wk.userHistory.index}>
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          All Contacts
        </Link>
      </Button>

      {/* Page header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(99,102,241,0.12)" }}
        >
          <Phone className="w-5 h-5" style={{ color: "#6366f1" }} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground leading-tight">
            {decodeURIComponent(number)}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">Contact call history</p>
        </div>
      </div>

      {/* KPI Stats — single card with dividers */}
      <HistoryStats historyData={historyData} />

      {/* Timeline */}
      {!historyData || historyData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Phone className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">No calls yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              No call history available for this number.
            </p>
          </div>
        </div>
      ) : (
        <div className="pb-4">
          <p className="text-sm font-semibold text-foreground mb-4">Call Timeline</p>
          <TimelineView historyData={historyData} />
        </div>
      )}
    </div>
  );
};

export default UserHistoryPage;
