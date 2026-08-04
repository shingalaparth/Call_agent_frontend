import { useMemo } from "react";
import DeleteUser from "@/features/organization/components/DeleteUser";

const User = ({ isOwner, loggedInUser, isAdmin }) => {
  const columns = useMemo(() => {
    const baseColumns = [
      {
        label: "No.",
        accessor: "sr_no",
      },
      {
        label: "Email",
        accessor: "email",
        renderCell: (row) => row.user.email,
      },
    ];

    if (isOwner) {
      baseColumns.push({
        label: "Action",
        accessor: "actions",
        renderCell: (row) => {
          const isSelf = row.user?._id === loggedInUser?._id;
          const isRowOwner = row.role === "owner";

          if (!isAdmin && isSelf && isRowOwner) return null;

          return <DeleteUser user={row} />;
        },
      });
    }

    return baseColumns;
  }, [isOwner, loggedInUser, isAdmin]);

  return columns;
};

export default User;
