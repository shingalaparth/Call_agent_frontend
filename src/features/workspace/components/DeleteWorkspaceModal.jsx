import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import {
  deleteWorkspace,
  getWorkspaceListAPI,
} from "@/features/workspace/store/workspaceSlice";
import { useState } from "react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { X } from "lucide-react";

const DeleteWorkspaceModal = ({ open, setOpen, workspace }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const dispatch = useDispatch();
  const { organizationDetail } = useSelector((state) => state.organization);
  const organizationId = organizationDetail?.data?._id;

  const handleDelete = async () => {
    if (!workspace?._id) return;

    setIsDeleting(true);
    try {
      const response = await dispatch(deleteWorkspace(workspace._id));

      if (response && !response.error) {
        // Refresh the workspace list
        if (organizationId) {
          await dispatch(getWorkspaceListAPI());
        }
        setOpen(false);
      }
    } catch (error) {
      console.error("Error deleting workspace:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (!isDeleting) {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">
            Delete Workspace
          </DialogTitle>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            disabled={isDeleting}
            className="h-8 w-8 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="py-4">
          <p className="text-foreground">
            Are you sure you want to delete{" "}
            <span className="font-semibold">&quot;{workspace?.name}&quot;</span>
            ?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This action cannot be undone. All data associated with this
            workspace will be permanently removed.
          </p>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting || !workspace?._id}
            className="flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Deleting...
              </>
            ) : (
              "Delete Workspace"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteWorkspaceModal;
