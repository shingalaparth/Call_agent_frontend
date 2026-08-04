import { useMemo } from "react";
import { formatDateTime } from "@/shared/utils/date";
import { Badge } from "@/shared/ui/badge";
import { paymentStatusColor } from "@/features/wallet/utils/constants";
import InvoiceDownloadButton from "@/features/wallet/components/InvoiceDownloadButton";

const Payment = () => {
  const columns = useMemo(
    () => [
      {
        label: "Date",
        accessor: "createdAt",
        renderCell: (row) => formatDateTime(row.createdAt),
      },
      {
        label: "Amount",
        accessor: "amount",
        renderCell: (row) => (
          <div>
            {row.amount / 100} {row.currency}
          </div>
        ),
      },
      {
        label: "Status",
        accessor: "status",
        renderCell: (row) => (
          <Badge className={paymentStatusColor[row.status]}>{row.status}</Badge>
        ),
      },
      {
        label: "Invoice",
        accessor: "invoice_url",
        renderCell: (row) => {
          if (!row.paymentDetails?.invoice_url) return "—";
          return <InvoiceDownloadButton url={row.paymentDetails.invoice_url} />;
        },
      },
    ],
    [],
  );

  return columns;
};

export default Payment;
