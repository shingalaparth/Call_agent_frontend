import Table from "@/shared/components/Table";

const HistoryTable = ({
  data = [],
  loading = false,
  columns,
  emptyMessage,
}) => {
  return (
    <Table
      data={data}
      loading={loading}
      columns={columns}
      emptyMessage={emptyMessage}
    />
  );
};

export default HistoryTable;
