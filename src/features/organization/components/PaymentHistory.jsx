import { DEFAULT_PAGE_SIZE_OPTIONS } from "@/constants/pagination";
import PaginationControls from "@/features/callLogs/components/PaginationControls";
import { fetchOrganizationPaymentHistoryAPI } from "@/features/wallet/store/walletSlice";
import payment from "@/features/wallet/table/paymentColumns";
import HistoryTable from "@/shared/components/finance/HistoryTable";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const PaymentHistory = () => {
  const dispatch = useDispatch();
  const columns = payment();

  const { organizationPaymentHistory } = useSelector((state) => state.wallet);
  const { data, loading = false } = organizationPaymentHistory || {};

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    dispatch(
      fetchOrganizationPaymentHistoryAPI({
        page: currentPage,
        limit: itemsPerPage,
      }),
    );
  }, [dispatch, currentPage, itemsPerPage]);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handleItemsPerPageChange = useCallback((val) => {
    setItemsPerPage(Number(val));
    setCurrentPage(1);
  }, []);

  const totalPages = data?.totalPages || 1;
  const totalItems = data?.totalResults || 0;

  return (
    <div className="space-y-4">
      <HistoryTable
        data={data}
        loading={loading}
        columns={columns}
        emptyMessage="No payments found"
      />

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

export default PaymentHistory;
