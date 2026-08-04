import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import {
  deleteInvitedUserAPI,
  getUsers,
} from "@/features/users/store/userSlice";
import { Loader, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const DeleteUser = ({ user }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Trash2
        onClick={() => setOpen(true)}
        className="text-destructive h-4 w-4 cursor-pointer"
      />
      <DeleteUserModel user={user} open={open} setOpen={setOpen} />
    </>
  );
};

const DeleteUserModel = ({ user, open, setOpen }) => {
  const dispatch = useDispatch();

  const { loading = false } = useSelector((state) => state?.user?.delete);

  const handleDelete = async () => {
    await dispatch(deleteInvitedUserAPI(user?.user?._id));
    await dispatch(getUsers());
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">
            Delete Invited User
          </DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <p className="text-foreground">
            Are you sure you want to delete {user.user?.email}?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This action cannot be undone.
          </p>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={loading}
            onClick={handleDelete}
            className="flex items-center gap-2"
          >
            {loading ? <Loader className="h-4 w-4 animate-spin" /> : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteUser;
