import { useState } from "react";
import { useDispatch } from "react-redux";
import { FiLoader } from "react-icons/fi";
import { X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { deleteCampaignAPI } from "@/features/campaign/store/campaignSlice";

const DeleteCampaignModal = ({ open, setOpen, campaign, onDeleted }) => {
  const dispatch = useDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!campaign?._id) return;
    setIsDeleting(true);
    try {
      await dispatch(deleteCampaignAPI(campaign._id));
      await onDeleted?.();
      setOpen(false);
    } catch (err) {
      console.error("Error deleting campaign:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (!isDeleting) setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">
            Delete Campaign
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
            <span className="font-semibold">
              &quot;{campaign?.campaign_name}&quot;
            </span>
            ?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This action cannot be undone. The campaign will be permanently
            removed.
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
            disabled={isDeleting || !campaign?._id}
            className="flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Deleting...
              </>
            ) : (
              "Delete Campaign"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteCampaignModal;
