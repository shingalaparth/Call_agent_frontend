import { getUsers } from "@/features/users/store/userSlice";
import InviteUser from "@/features/organization/components/InviteUser";
import user from "@/features/organization/table/userColumns";
import Table from "@/shared/components/Table";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ADMIN_ROLES } from "@/shared/constants/roles";

const UserList = () => {
  const dispatch = useDispatch();
  const userRole = useMemo(() => localStorage.getItem("role"), []);
  const loggedInUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);

  const { loading = false, data = [] } = useSelector(
    (state) => state?.user?.list,
  );

  const isOwner = useMemo(() => {
    if (ADMIN_ROLES.includes(userRole)) return true;
    if (!loggedInUser) return false;
    return data?.some(
      (item) => item?.user?._id === loggedInUser?._id && item?.role === "owner",
    );
  }, [data, loggedInUser, userRole]);

  const columns = user({
    isOwner,
    loggedInUser,
    isAdmin: ADMIN_ROLES.includes(userRole),
  });

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  return (
    <>
      {isOwner && (
        <div className="w-full flex justify-end">
          <InviteUser />
        </div>
      )}

      <Table
        data={data}
        loading={loading}
        columns={columns}
        emptyMessage="No users found"
      />
    </>
  );
};

export default UserList;
