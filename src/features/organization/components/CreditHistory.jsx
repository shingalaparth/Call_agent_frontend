import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGE_SIZE_OPTIONS,
} from "@/constants/pagination";
import PaginationControls from "@/features/callLogs/components/PaginationControls";
import { fetchOrganizationCreditHistoryAPI } from "@/features/wallet/store/walletSlice";
import credit from "@/features/wallet/table/creditColumns";
// import CSVExportButton from "@/shared/components/CSVExportButton";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import SortToggleButton from "@/shared/components/SortToggleButton";
import { CallLogsFiltersModal } from "@/shared/components/filters/CallLogsFiltersModal";
import HistoryTable from "@/shared/components/finance/HistoryTable";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { getActiveFilters } from "@/shared/utils/filter";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const defaultFilters = {
  startDate: null,
  endDate: null,
  start_duration: 0,
  end_duration: 0,
  success_evaluation: null,
  call_direction: null,
};

const SHOW_FILTERS = {
  dateRange: true,
  singleDate: false,
  duration: true,
  status: false,
  endedReason: false,
  assistant: false,
  structure: false,
  successEvaluation: true,
  callDirection: true,
};

const CreditHistory = () => {
  const dispatch = useDispatch();
  const columns = credit();

  const { organizationCreditHistory } = useSelector((state) => state.wallet);
  const { data = [], loading = false } = organizationCreditHistory || {};

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_PAGE_SIZE);
  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("desc");

  const debouncedSearch = useDebounce(searchQuery, 500);

  const fetchData = useCallback(
    (page, limit, activeFilters, sortOrder) => {
      const activeFilter = getActiveFilters(activeFilters, {
        includeStatus: true,
        includeAssistant: false,
      });

      const body = {
        page,
        limit,
        sort: sortOrder,
        ...activeFilter,
      };

      // pass phone search as search if provided
      if (debouncedSearch?.trim()) {
        body.search = debouncedSearch.trim();
      }

      dispatch(fetchOrganizationCreditHistoryAPI(body));
    },
    [dispatch, debouncedSearch],
  );

  useEffect(() => {
    fetchData(currentPage, itemsPerPage, appliedFilters, sort);
  }, [currentPage, itemsPerPage, appliedFilters, sort, fetchData]);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handleItemsPerPageChange = useCallback((val) => {
    setItemsPerPage(Number(val));
    setCurrentPage(1);
  }, []);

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

  // const handleExportCSV = () => {
  //   // CSV export button is non-functional (mock) as requested
  // };

  const results = data?.results || [];
  const totalPages = data?.totalPages || 1;
  const totalItems = data?.totalResults || 0;

  return (
    <div className="space-y-4">
      {/* Table Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <p className="text-xs text-muted-foreground font-medium">
          {totalItems} transaction{totalItems !== 1 ? "s" : ""} found
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
          <SortToggleButton
            sort={sort}
            onToggle={() => {
              setSort((s) => (s === "desc" ? "asc" : "desc"));
              setCurrentPage(1);
            }}
          />
          <CallLogsFiltersModal
            filters={filters}
            onFilterChange={handleFilterChange}
            onApplyFilters={applyFilters}
            onClearFilters={clearFilters}
            loading={false}
            showFilters={SHOW_FILTERS}
          />
          {/* <CSVExportButton
            onClick={handleExportCSV}
            disabled={!results.length}
          /> */}
        </div>
      </div>

      {/* Credit History Table */}
      <HistoryTable
        data={results}
        loading={loading}
        columns={columns}
        emptyMessage="No credit transactions found"
      />

      {/* Pagination */}
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        itemsPerPageOptions={DEFAULT_PAGE_SIZE_OPTIONS}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />
    </div>
  );
};

export default CreditHistory;
