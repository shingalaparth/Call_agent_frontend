import PaginationControls from "@/features/callLogs/components/PaginationControls";
import { useCallHistoryColumns } from "@/features/callLogs/table/useCallHistoryColumns";
import { CALL_HISTORY_STATUS } from "@/features/callLogs/utils/constants";
import CopyContactsModal from "@/features/campaign/components/CopyContactsModal";
import {
  exportCallLogsCSV,
  fetchCompletedLogs,
} from "@/features/campaign/store/campaignSlice";
import CSVExportButton from "@/shared/components/CSVExportButton";
import { CallLogsFiltersModal } from "@/shared/components/filters/CallLogsFiltersModal";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import SortToggleButton from "@/shared/components/SortToggleButton";
import Table from "@/shared/components/Table";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { getActiveFilters } from "@/shared/utils/filter";
import { Copy } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const defaultFilters = {
  startDate: null,
  endDate: null,
  singleDate: null,
  singleStartTime: "",
  singleEndTime: "",
  start_duration: 0,
  end_duration: 0,
  endedReason: "",
  structureFilters: [],
  success_evaluation: null,
  call_direction: null,
};

const CompletedContactsTable = ({ refreshTrigger, setSelectedCallLogId }) => {
  const dispatch = useDispatch();
  const { campaignId } = useParams();

  const { completedCallLogsData } = useSelector((state) => state.campaign);
  const { loading, data, pagination } = completedCallLogsData;

  const itemsPerPageOptions = [10, 25, 50, 100];

  const [exportLoading, setExportLoading] = useState(false);
  const [copyContactModal, setCopyContactModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("desc");

  const debouncedSearch = useDebounce(searchQuery, 500);

  // Unified data fetch function (uses appliedFilters)
  const fetchData = useCallback(() => {
    if (!campaignId) return;

    const payload = {
      campaign_id: campaignId,
      page: currentPage,
      limit: itemsPerPage,
      ...getActiveFilters(appliedFilters),
      ...(debouncedSearch ? { search: debouncedSearch } : {}),
      sort,
    };

    dispatch(fetchCompletedLogs(payload));
  }, [
    campaignId,
    currentPage,
    itemsPerPage,
    appliedFilters,
    debouncedSearch,
    sort,
    dispatch,
  ]);

  const columns = useCallHistoryColumns(setSelectedCallLogId, false, fetchData);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Trigger on mount, pagination, or refresh
  useEffect(() => {
    fetchData();
  }, [fetchData, refreshTrigger]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setCurrentPage(1);
  };

  const handleExportCSV = async () => {
    if (!data?.results?.length) return;
    setExportLoading(true);
    try {
      const payload = {
        campaign_id: campaignId,
        status: [
          CALL_HISTORY_STATUS.completed,
          CALL_HISTORY_STATUS.timeout,
          CALL_HISTORY_STATUS.ended,
        ],
        ...getActiveFilters(appliedFilters),
        search: debouncedSearch || undefined,
      };
      await dispatch(exportCallLogsCSV(payload));
    } catch (error) {
      console.error("CSV export failed", error);
      toast.error("Export failed");
    } finally {
      setExportLoading(false);
    }
  };

  const handlePageChange = (newPage) => setCurrentPage(newPage);
  const handleItemsPerPageChange = (val) => {
    setItemsPerPage(Number(val));
    setCurrentPage(1);
  };

  const onRow = (event, row) => {
    event.stopPropagation();
    setSelectedCallLogId(row.original._id);
  };

  return (
    <>
      <Card className="p-0 gap-0">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              Completed Contacts
            </span>
            <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
              {pagination?.totalItems || 0}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
            <Button
              variant="outline"
              size="sm"
              disabled={pagination?.totalItems === 0}
              onClick={() => setCopyContactModal(true)}
            >
              <Copy className="h-3.5 w-3.5" />
              Copy
            </Button>
            <SortToggleButton
              sort={sort}
              onToggle={() => setSort((s) => (s === "desc" ? "asc" : "desc"))}
            />
            <CallLogsFiltersModal
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyFilters={applyFilters}
              onClearFilters={clearFilters}
              loading={loading}
              showFilters={{
                dateRange: true,
                duration: true,
                status: false,
                singleDate: true,
                endedReason: true,
                assistant: false,
                structure: true,
                successEvaluation: true,
                callDirection: true,
              }}
            />
            <CSVExportButton
              onClick={handleExportCSV}
              disabled={!data?.results?.length || exportLoading}
              isLoading={exportLoading}
            />
          </div>
        </div>
        <Table
          onRow={onRow}
          loading={loading}
          data={data?.results}
          emptyMessage="No completed contacts found."
          columns={columns}
        />
        <div className="px-5 py-3">
          <PaginationControls
            currentPage={currentPage}
            totalPages={pagination?.totalPages || 1}
            totalItems={pagination?.totalItems || 0}
            itemsPerPage={itemsPerPage}
            itemsPerPageOptions={itemsPerPageOptions}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      </Card>

      {/* ✅ CopyContactsModal */}
      <CopyContactsModal
        isopen={copyContactModal}
        onClose={() => setCopyContactModal(false)}
        fromCampaignId={campaignId}
        filter={{
          status: [
            CALL_HISTORY_STATUS.completed,
            CALL_HISTORY_STATUS.timeout,
            CALL_HISTORY_STATUS.ended,
          ],
          ...getActiveFilters(filters),
        }}
      />
    </>
  );
};

export default CompletedContactsTable;
