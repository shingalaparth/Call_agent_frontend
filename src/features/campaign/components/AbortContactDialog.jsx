import { useState } from "react";
import { useDispatch } from "react-redux";
import { FiLoader } from "react-icons/fi";
import { Ban, X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { abortPendingContact } from "@/features/campaign/store/campaignSlice";

const AbortContactDialog = ({ open, setOpen, contact, onAborted }) => {
  const dispatch = useDispatch();
  const [isAborting, setIsAborting] = useState(false);

  const handleAbort = async () => {
    if (!contact?._id) return;
    setIsAborting(true);
    try {
      await dispatch(abortPendingContact({ contact_id: contact._id }));
      await onAborted?.();
      setOpen(false);
    } catch (err) {
      console.error("Error aborting call:", err);
    } finally {
      setIsAborting(false);
    }
  };

  const handleClose = () => {
    if (!isAborting) setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive flex items-center gap-2">
            <Ban className="h-4 w-4" />
            Abort Call
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            disabled={isAborting}
            className="h-8 w-8 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="py-4">
          <p className="text-foreground">
            Abort the call to{" "}
            <span className="font-semibold">
              {contact?.phone_number || "this number"}
            </span>
            ?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            The system will not dial this number. The contact will be moved to
            the Aborted list and excluded from further attempts.
          </p>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isAborting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleAbort}
            disabled={isAborting || !contact?._id}
            className="flex items-center gap-2"
          >
            {isAborting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Aborting...
              </>
            ) : (
              "Abort Call"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AbortContactDialog;
