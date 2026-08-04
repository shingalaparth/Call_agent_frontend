import {
  deleteApiToolApi,
  fetchApiToolsApi,
} from "@/features/apiTools/store/apiToolsSlice";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";
import { useDispatch } from "react-redux";

const DeleteToolModal = ({ open, tool, onClose }) => {
  const dispatch = useDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!tool?._id) return;
    setIsDeleting(true);
    const res = await dispatch(deleteApiToolApi(tool._id));
    if (res?.status === 200) {
      toast.success("Tool deleted");
      dispatch(fetchApiToolsApi());
      onClose();
    }
    setIsDeleting(false);
  };

  const handleClose = () => {
    if (!isDeleting) onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">Delete Tool</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <p className="text-foreground">
            Are you sure you want to delete{" "}
            <span className="font-semibold">&quot;{tool?.name}&quot;</span>?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This tool will be removed from all assistants that use it. This
            action cannot be undone.
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting || !tool?._id}
            className="flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Deleting...
              </>
            ) : (
              "Delete Tool"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteToolModal;
