import PaginationControls from "@/features/callLogs/components/PaginationControls";
import TranscriptSidebar from "@/features/callLogs/components/TranscriptSidebar";
import { useCallHistoryColumns } from "@/features/callLogs/table/useCallHistoryColumns";
import {
  exportCallLogsCSV,
  exportOrgCallLogsCSV,
  fetchCallLogs,
  fetchOrgCallLogs,
} from "@/features/campaign/store/campaignSlice";
import CSVExportButton from "@/shared/components/CSVExportButton";
import { CallLogsFiltersModal } from "@/shared/components/filters/CallLogsFiltersModal";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import SortToggleButton from "@/shared/components/SortToggleButton";
import Table from "@/shared/components/Table";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { getActiveFilters } from "@/shared/utils/filter";
import { PhoneCall } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const orgShowFilters = {
  dateRange: true,
  duration: true,
  status: true,
  successEvaluation: true,
  callDirection: true,
  singleDate: true,
  assistant: false,
  endedReason: false,
  structure: false,
};

const defaultFilters = {
  startDate: null,
  endDate: null,
  singleDate: null,
  singleStartTime: "",
  singleEndTime: "",
  start_duration: 0,
  end_duration: 0,
  endedReason: "",
  status: [],
  assistant: "",
  structureFilters: [],
  success_evaluation: null,
  call_direction: null,
};

const CallLogsTable = ({ initialAssistantId = null, orgMode = false }) => {
  const dispatch = useDispatch();
  const { data, loading, pagination } = useSelector(
    (state) => state.campaign[orgMode ? "orgCallLogsData" : "callLogsData"],
  );
  const [selectedCallLogId, setSelectedCallLogId] = useState(null);
  const [exportLoading, setExportLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [filters, setFilters] = useState(() => ({
    ...defaultFilters,
    assistant: initialAssistantId || "",
  }));

  const [appliedFilters, setAppliedFilters] = useState(() => ({
    ...defaultFilters,
    assistant: initialAssistantId || "",
  }));

  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);
  const [sort, setSort] = useState("desc");

  const itemsPerPageOptions = [10, 25, 50, 100];

  const fetchData = useCallback(() => {
    const payload = {
      page: currentPage,
      limit: itemsPerPage,
      ...getActiveFilters(appliedFilters),
      ...(debouncedSearch ? { search: debouncedSearch } : {}),
      sort,
    };

    dispatch(orgMode ? fetchOrgCallLogs(payload) : fetchCallLogs(payload));
  }, [
    currentPage,
    itemsPerPage,
    appliedFilters,
    debouncedSearch,
    sort,
    dispatch,
    orgMode,
  ]);

  const columns = useCallHistoryColumns(
    setSelectedCallLogId,
    false,
    fetchData,
    orgMode ? (row) => row?.workspace : undefined,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage, fetchData]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const applyFilters = () => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    const resetState = {
      ...defaultFilters,
      assistant: "",
    };
    setFilters(resetState);
    setAppliedFilters(resetState);
    setCurrentPage(1);
  };

  const handleExportCSV = async () => {
    try {
      setExportLoading(true);

      const payload = {
        ...getActiveFilters(filters),
        search: debouncedSearch || undefined,
      };

      await dispatch(orgMode ? exportOrgCallLogsCSV(payload) : exportCallLogsCSV(payload));
    } catch (error) {
      console.error("Error exporting CSV:", error);
      alert("Failed to export CSV");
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
    setSelectedCallLogId(row.original?._id);
  };

  const totalPages = pagination?.totalPages || 1;
  const totalItems = pagination?.totalItems || 0;
  const isEmpty = !loading && !data?.results?.length;

  return (
    <>
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Call Logs</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {totalItems
              ? `${totalItems} call${totalItems !== 1 ? "s" : ""} found`
              : "View and analyze your call history"}
          </p>
        </div>
        
        <div className="flex items-center gap-2 flex-shrink-0">
          <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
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
            {...(orgMode && { showFilters: orgShowFilters })}
          />
          <CSVExportButton
            onClick={handleExportCSV}
            disabled={loading || exportLoading || !data?.results?.length}
            isLoading={exportLoading}
          />
        </div>
      </div>

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <PhoneCall className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No call logs found
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Calls made by your voice assistants will appear here.
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      {!isEmpty && (
        <Table
          onRow={onRow}
          loading={loading}
          data={data?.results}
          emptyMessage="No call logs found."
          columns={columns}
        />
      )}

      {/* Pagination */}
      {!isEmpty && (
        <div className="mt-6">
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
      )}

      {selectedCallLogId && (
        <TranscriptSidebar
          callLogId={selectedCallLogId}
          callLogIds={data?.results?.map((item) => item._id) || []}
          onCallLogChange={setSelectedCallLogId}
          onClose={() => setSelectedCallLogId(null)}
          workspaceId={
            orgMode
              ? data?.results?.find((item) => item._id === selectedCallLogId)
                  ?.workspace
              : undefined
          }
        />
      )}
    </>
  );
};

export default CallLogsTable;
