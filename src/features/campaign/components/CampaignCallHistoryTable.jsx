import PaginationControls from "@/features/callLogs/components/PaginationControls";
import { useCallHistoryColumns } from "@/features/callLogs/table/useCallHistoryColumns";
import {
  exportCallLogsCSV,
  fetchCallLogs,
} from "@/features/campaign/store/campaignSlice";
import CSVExportButton from "@/shared/components/CSVExportButton";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import SortToggleButton from "@/shared/components/SortToggleButton";
import Table from "@/shared/components/Table";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Card } from "@/shared/ui/card";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const CampaignCallHistoryTable = ({ refreshTrigger, setSelectedCallLogId }) => {
  const dispatch = useDispatch();
  const { campaignId } = useParams();

  const { callLogsData } = useSelector((state) => state.campaign);
  const { loading, data: callLogs, pagination } = callLogsData;

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [exportLoading, setExportLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("desc");
  const itemsPerPageOptions = [10, 25, 50, 100];

  const debouncedSearch = useDebounce(searchQuery, 500);

  const fetchData = useCallback(() => {
    if (!campaignId) return;
    dispatch(
      fetchCallLogs({
        campaign_id: campaignId,
        page: currentPage,
        limit: itemsPerPage,
        sort,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
      }),
    );
  }, [campaignId, currentPage, itemsPerPage, sort, debouncedSearch, dispatch]);

  const columns = useCallHistoryColumns(setSelectedCallLogId, false, fetchData);

  useEffect(() => {
    fetchData();
  }, [fetchData, refreshTrigger]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const handleExportCSV = async () => {
    try {
      setExportLoading(true);
      const payload = {
        campaign_id: campaignId,
        search: debouncedSearch || undefined,
      };
      await dispatch(exportCallLogsCSV(payload));
    } catch (error) {
      console.error("Error exporting CSV:", error),
        toast?.error("Failed to export CSV. Please try again.");
    } finally {
      setExportLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(Number(newItemsPerPage));
    setCurrentPage(1);
  };

  const onRow = (event, row) => {
    event.stopPropagation();
    setSelectedCallLogId(row.original._id);
  };

  const totalPages = pagination?.totalPages || 1;
  const totalItems = pagination?.totalItems || 0;

  return (
    <Card className="p-0 gap-0">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">
            Call History
          </span>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
            {totalItems}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
          <SortToggleButton
            sort={sort}
            onToggle={() => setSort((s) => (s === "desc" ? "asc" : "desc"))}
          />
          <CSVExportButton
            onClick={handleExportCSV}
            disabled={loading || exportLoading || !callLogs?.results?.length}
            isLoading={exportLoading}
          />
        </div>
      </div>
      <Table
        onRow={onRow}
        loading={loading}
        data={callLogs?.results}
        emptyMessage="No call logs found."
        columns={columns}
      />
      <div className="px-5 py-3">
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          itemsPerPageOptions={itemsPerPageOptions}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>
    </Card>
  );
};

export default CampaignCallHistoryTable;
