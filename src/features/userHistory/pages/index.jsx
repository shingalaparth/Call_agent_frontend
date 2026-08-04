import { routes } from "@/app/routes/paths";
import PaginationControls from "@/features/callLogs/components/PaginationControls";
import { userHistoryListApi } from "@/features/userHistory/store/userHistorySlice";
import SearchPhoneNumber from "@/shared/components/SearchPhoneNumber";
import Table from "@/shared/components/Table";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Badge } from "@/shared/ui/badge";
import { formatDateTime } from "@/shared/utils/date";
import { Hash, Phone, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const columns = [
  {
    label: "Phone Number",
    accessor: "_id",
    renderCell: (row) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Phone className="w-3.5 h-3.5 text-primary" />
        </div>
        <span className="font-medium">{row._id}</span>
      </div>
    ),
  },
  {
    label: "Calls",
    accessor: "count",
    renderCell: (row) => (
      <Badge variant="secondary" className="gap-1 font-semibold">
        <Hash className="w-3 h-3" />
        {row.count}
      </Badge>
    ),
  },
  {
    label: "Last Activity",
    accessor: "latestCreatedAt",
    renderCell: (row) => (
      <span className="text-muted-foreground">
        {formatDateTime(row.latestCreatedAt)}
      </span>
    ),
  },
];

const UserHistoryListPage = () => {
  const dispatch = useDispatch();
  const { userHistoryList } = useSelector((state) => state.userHistory);
  const { loading, data, pagination } = userHistoryList;

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPageOptions = [10, 25, 50, 100];

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  useEffect(() => {
    dispatch(
      userHistoryListApi({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearchQuery,
      }),
    );
  }, [dispatch, currentPage, itemsPerPage, debouncedSearchQuery]);

  useEffect(() => {
    if (currentPage !== 1) setCurrentPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchQuery]);

  const handlePageChange = (newPage) => setCurrentPage(newPage);
  const handleItemsPerPageChange = (val) => {
    setItemsPerPage(Number(val));
    setCurrentPage(1);
  };

  const isEmpty = !loading && (!data?.results || data.results.length === 0);

  return (
    <div className="h-full overflow-y-auto">
      {/* Page Header + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User History</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {pagination?.totalItems
              ? `${pagination.totalItems} contact${
                  pagination.totalItems !== 1 ? "s" : ""
                } found`
              : "Browse call history by contact phone number"}
          </p>
        </div>

        <SearchPhoneNumber value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Users className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No contacts found
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
              Call history will appear here once contacts have been reached.
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      {!isEmpty && (
        <>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <Table
              loading={loading}
              getRowLink={(row) =>
                routes.wk.userHistory.get(encodeURIComponent(row._id))
              }
              data={data?.results}
              emptyMessage="No completed contacts found."
              columns={columns}
            />
          </div>

          <div className="mt-4">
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
        </>
      )}
    </div>
  );
};

export default UserHistoryListPage;
