import {
  archiveOrgOrWorkspaceApi,
  unarchiveOrgOrWorkspaceApi,
} from "@/features/organization/store/organizationSlice";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Loader2, X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";

const ArchiveToggleModal = ({
  open,
  setOpen,
  item,
  type, // "organization" | "workspace"
  onSuccess,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const isArchived = Boolean(item?.archivedAt);

  const handleConfirm = async () => {
    if (!item?._id) return;
    setLoading(true);

    try {
      const payload = { id: item._id, type };

      if (isArchived) {
        await dispatch(unarchiveOrgOrWorkspaceApi(payload));
      } else {
        await dispatch(archiveOrgOrWorkspaceApi(payload));
      }

      await onSuccess?.(); // refresh list
      setOpen(false);
    } catch (err) {
      console.error("Archive toggle failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-primary">
            {isArchived ? "Unarchive" : "Archive"} {type}
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            disabled={loading}
            className="h-8 w-8 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="py-4 text-foreground">
          Are you sure you want to{" "}
          <span className="font-semibold">
            {isArchived ? "unarchive" : "archive"} {`"${item?.name}"`}
          </span>
          ?
          <p className="text-muted-foreground text-sm mt-2">
            {isArchived
              ? "This will restore it to active use."
              : "You can always change this again later."}
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant={isArchived ? "default" : "destructive"}
            onClick={handleConfirm}
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Processing...
              </>
            ) : isArchived ? (
              "Unarchive"
            ) : (
              "Archive"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ArchiveToggleModal;
