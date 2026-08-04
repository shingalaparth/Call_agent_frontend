import { CSV_ERROR_MESSAGES } from "@/constants/csv";
import { DEFAULT_PAGE_SIZE_OPTIONS } from "@/constants/pagination";
import PaginationControls from "@/features/callLogs/components/PaginationControls";
import { CALL_HISTORY_STATUS } from "@/features/callLogs/utils/constants";
import {
  campaignContactsApi,
  exportCallLogsCSV,
} from "@/features/campaign/store/campaignSlice";
import { useCampaignCallHistoryColumns } from "@/features/campaign/table/useCampaignCallHistoryColumns";
import CSVExportButton from "@/shared/components/CSVExportButton";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import SortToggleButton from "@/shared/components/SortToggleButton";
import Table from "@/shared/components/Table";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Card } from "@/shared/ui/card";
import toast from "@/shared/utils/toast";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const FailedContactsTable = ({ refreshTrigger, setSelectedCallLogId }) => {
  const dispatch = useDispatch();
  const { campaignId } = useParams();

  const { campaignContactsData } = useSelector((state) => state.campaign);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [exportLoading, setExportLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("desc");

  const debouncedSearch = useDebounce(searchQuery, 500);

  const columns = useCampaignCallHistoryColumns(setSelectedCallLogId, {
    isFailed: true,
  });

  // Consolidated fetch logic - handles both mount and refresh trigger
  useEffect(() => {
    if (!campaignId) return;
    dispatch(
      campaignContactsApi({
        campaign_id: campaignId,
        page: currentPage,
        limit: itemsPerPage,
        status: CALL_HISTORY_STATUS.failed,
        sort,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
      }),
    );
  }, [campaignId, currentPage, itemsPerPage, sort, refreshTrigger, debouncedSearch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Memoized handlers to prevent unnecessary re-renders
  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handleItemsPerPageChange = useCallback((val) => {
    setItemsPerPage(Number(val));
    setCurrentPage(1);
  }, []);

  // CSV Export handler using consolidated API
  const handleExportCSV = async () => {
    try {
      setExportLoading(true);
      if (!campaignId) {
        toast.error("Campaign ID is required for export");
        return;
      }
      const totalItems = campaignContactsData?.data?.totalResults || 0;
      if (totalItems === 0) {
        toast.error(CSV_ERROR_MESSAGES.NO_DATA);
        return;
      }
      const payload = {
        campaign_id: campaignId,
        status: [CALL_HISTORY_STATUS.failed],
        search: debouncedSearch || undefined,
      };

      await dispatch(exportCallLogsCSV(payload));
    } catch (error) {
      console.error("Error exporting CSV:", error);
    } finally {
      setExportLoading(false);
    }
  };

  const onRow = (event, row) => {
    event.stopPropagation();
    setSelectedCallLogId(row.original.historyId);
  };

  const totalContacts = campaignContactsData?.data?.totalResults || 0;
  const isExportDisabled =
    campaignContactsData?.loading || totalContacts === 0 || exportLoading;

  return (
    <Card className="p-0 gap-0">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">
            Failed Contacts
          </span>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
            {totalContacts}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
          <SortToggleButton sort={sort} onToggle={() => setSort((s) => (s === "desc" ? "asc" : "desc"))} />
          <CSVExportButton
            onClick={handleExportCSV}
            disabled={isExportDisabled}
            isLoading={exportLoading}
          />
        </div>
      </div>
      <Table
        onRow={onRow}
        loading={campaignContactsData?.loading}
        data={campaignContactsData?.data?.results}
        emptyMessage="No failed contacts found."
        columns={columns}
      />
      <div className="px-5 py-3">
        <PaginationControls
          currentPage={currentPage}
          totalPages={campaignContactsData?.data?.totalPages || 1}
          totalItems={campaignContactsData?.data?.totalResults || 0}
          itemsPerPage={itemsPerPage}
          itemsPerPageOptions={DEFAULT_PAGE_SIZE_OPTIONS}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>
    </Card>
  );
};

export default FailedContactsTable;
