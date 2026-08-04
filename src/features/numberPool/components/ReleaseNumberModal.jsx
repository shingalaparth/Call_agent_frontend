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
import { releaseNumberApi } from "@/features/numberPool/store/numberPoolSlice";

const ReleaseNumberModal = ({ open, setOpen, number }) => {
  const dispatch = useDispatch();
  const [isReleasing, setIsReleasing] = useState(false);

  const handleRelease = async () => {
    if (!number?._id) return;
    setIsReleasing(true);
    try {
      await dispatch(releaseNumberApi(number._id));
      setOpen(false);
    } catch {
      // error already toasted inside the thunk
    } finally {
      setIsReleasing(false);
    }
  };

  const handleClose = () => {
    if (!isReleasing) setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">Release Number</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            disabled={isReleasing}
            className="h-8 w-8 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="py-4">
          <p className="text-foreground">
            Are you sure you want to release{" "}
            <span className="font-semibold font-mono">{number?.number}</span>?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This action cannot be undone. The number will be permanently
            released back to the provider and become unavailable.
          </p>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isReleasing}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleRelease}
            disabled={isReleasing || !number?._id}
            className="flex items-center gap-2"
          >
            {isReleasing ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Releasing...
              </>
            ) : (
              "Release Number"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReleaseNumberModal;
