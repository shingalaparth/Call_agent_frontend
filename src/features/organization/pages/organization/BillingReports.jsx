import PaginationControls from "@/features/callLogs/components/PaginationControls";
import {
  downloadBillingReport,
  fetchBillingReports,
} from "@/features/organization/store/billingReportsSlice";
import ShowToolTip from "@/shared/components/ShowToolTip";
import Table from "@/shared/components/Table";
import { formatDate, formatDateTime } from "@/shared/utils/date";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  Download,
  Loader2,
  Receipt,
  RefreshCw,
} from "lucide-react";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

const STATUS_VARIANT = {
  completed: {
    className:
      "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
    label: "Completed",
  },
  processing: {
    className:
      "bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-300",
    label: "Processing",
  },
  pending: {
    className:
      "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300",
    label: "Pending",
  },
  failed: {
    className:
      "bg-destructive/15 text-destructive border-destructive/30",
    label: "Failed",
  },
};

const StatusBadge = ({ status, error }) => {
  const variant = STATUS_VARIANT[status] || {
    className: "bg-muted text-muted-foreground border-border",
    label: status || "Unknown",
  };

  const badge = (
    <Badge variant="outline" className={variant.className}>
      {variant.label}
    </Badge>
  );

  if (status === "failed" && error) {
    return <ShowToolTip tooltipContent={error}>{badge}</ShowToolTip>;
  }
  return badge;
};

const BillingReportsPage = () => {
  const dispatch = useDispatch();
  const { list, query, downloadingId } = useSelector(
    (state) => state.billingReports,
  );

  const { loading, data } = list;
  const results = data?.results ?? [];
  const totalResults = data?.totalResults ?? 0;
  const totalPages = data?.totalPages ?? 1;
  const currentPage = query.page;
  const itemsPerPage = query.limit;

  useEffect(() => {
    dispatch(fetchBillingReports({ page: query.page, limit: query.limit }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRefresh = () => {
    dispatch(fetchBillingReports(query));
  };

  const handlePageChange = (page) => {
    dispatch(fetchBillingReports({ ...query, page }));
  };

  const handleItemsPerPageChange = (value) => {
    dispatch(fetchBillingReports({ ...query, page: 1, limit: Number(value) }));
  };

  const handleDownload = (report) => {
    if (report.status !== "completed") return;
    dispatch(downloadBillingReport(report));
  };

  const columns = useMemo(
    () => [
      {
        label: "Period",
        accessor: "periodStart",
        renderCell: (row) => (
          <span className="font-medium text-foreground">
            {formatDate(row.periodStart)} – {formatDate(row.periodEnd)}
          </span>
        ),
      },
      {
        label: "Status",
        accessor: "status",
        renderCell: (row) => (
          <StatusBadge status={row.status} error={row.error} />
        ),
      },
      {
        label: "Call Count",
        accessor: "rowCount",
        renderCell: (row) => (row.rowCount ?? 0).toLocaleString(),
      },
      {
        label: "Generated",
        accessor: "completedAt",
        renderCell: (row) =>
          formatDateTime(row.completedAt ?? row.createdAt, "—"),
      },
      {
        label: "Actions",
        id: "actions",
        renderCell: (row) => {
          const isReady = row.status === "completed";
          const isDownloading = downloadingId === row._id;
          const tooltip = isReady
            ? "Download CSV"
            : row.status === "failed"
              ? row.error || "Report failed to generate"
              : "Report not ready yet";

          return (
            <ShowToolTip tooltipContent={tooltip}>
              <span className="inline-flex">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!isReady || isDownloading}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleDownload(row);
                  }}
                  aria-label="Download billing report"
                >
                  {isDownloading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  <span>Download</span>
                </Button>
              </span>
            </ShowToolTip>
          );
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [downloadingId],
  );

  const isEmpty = !loading && results.length === 0;

  return (
    <div className="h-full overflow-y-auto">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Billing Reports
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Weekly per-call billing reports, generated every Monday for the
            previous week.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={handleRefresh}
            disabled={loading}
            aria-label="Refresh billing reports"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </Button>
        </div>
      </div>

      {/* Empty state */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <div className="bg-primary/10 rounded-2xl p-5">
            <Receipt className="w-10 h-10 text-primary" />
          </div>
          <div>
            <p className="text-base font-semibold text-foreground">
              No billing reports yet
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
              Your first weekly report will appear here next Monday once the
              cron runs.
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      {!isEmpty && (
        <Table
          loading={loading}
          data={results}
          columns={columns}
          emptyMessage="No billing reports found."
        />
      )}

      {/* Pagination */}
      {!isEmpty && (
        <div className="mt-6">
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalResults}
            itemsPerPage={itemsPerPage}
            itemsPerPageOptions={ITEMS_PER_PAGE_OPTIONS}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default BillingReportsPage;
