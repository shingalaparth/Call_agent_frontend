import {
  flexRender,
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
} from "@tanstack/react-table";

import { FileSearch2 } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";

// IMPORTANT: Do not remove this as it will break table and cause infinite rendering
const DEFAULT_DATA = [];
const DEFAULT_COLUMNS = [];

const getRows = ({ data = [] }) => {
  return data?.map((item, index) => ({
    ...item,
    sr_no: item?.sr_no ?? index + 1,
  }));
};

const getColumns = ({ columns = [] }) => {
  const columnHelper = createColumnHelper();
  return columns.map((col) => {
    const props = {};
    if (col?.renderCell) {
      props["id"] = col.id || col.label;
      props["cell"] = (info) => col?.renderCell(info.row.original);
    }
    return columnHelper.accessor(col.accessor || col.label, {
      ...props,
      header: () => col.label,
      footer: (info) => info.column.id,
    });
  });
};

export const TableSkeleton = ({ rows, columns }) => {
  return [...Array(rows)].map((_, index) => (
    <tr key={index}>
      {[...Array(columns)].map((_, columnIndex) => (
        <td key={columnIndex} className="border-4 border-card">
          <div className="h-11 w-full bg-muted animate-pulse rounded" />
        </td>
      ))}
    </tr>
  ));
};

const Table = ({
  data = DEFAULT_DATA,
  columns = DEFAULT_COLUMNS,
  loading = false,
  onRow = () => null,
  emptyMessage = "No Data Available",
  getRowLink,
}) => {
  const rowsData = useMemo(() => getRows({ data }), [data]);
  const columnsData = useMemo(() => getColumns({ columns }), [columns]);

  const table = useReactTable({
    data: rowsData,
    columns: columnsData,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = table.getRowModel().rows;
  const headers = table.getHeaderGroups();

  return (
    <div className="w-full overflow-x-auto border-y border-border">
      <table className="relative w-full">
        <thead>
          {headers.map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide bg-muted/60 whitespace-nowrap sticky top-0 z-[50]"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {loading ? (
            <TableSkeleton
              rows={data.length || 10}
              columns={Math.max(columns.length, 1)}
            />
          ) : rows.length === 0 ? (
            <tr>
              <td
                className="relative font-medium h-96"
                colSpan={Math.max(columns?.length ?? 0, 1)}
              >
                <div className="flex flex-col gap-4 w-full h-full justify-center items-center">
                  <FileSearch2 className="w-14 h-14 stroke-1" />
                  <span>{emptyMessage}</span>
                </div>
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const link = getRowLink?.(row.original);

              const rowContent = (
                <>
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="relative px-4 py-3 text-sm text-foreground whitespace-nowrap"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </>
              );

              return link ? (
                <Link key={row.id} to={link} className="contents">
                  <tr className="!border-b last:border-b-0 border-border cursor-pointer hover:bg-muted/50 transition-colors">
                    {rowContent}
                  </tr>
                </Link>
              ) : (
                <tr
                  key={row.id}
                  className="!border-b last:border-b-0 border-border cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={(event) => onRow(event, row)}
                >
                  {rowContent}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
