import { deleteWhatsappNumberAPI } from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { FiLoader } from "react-icons/fi";
import { useDispatch } from "react-redux";

const DeleteWhatsAppNumberModal = ({ open, onClose, number }) => {
  const dispatch = useDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!number?._id) return;
    setIsDeleting(true);
    try {
      await dispatch(deleteWhatsappNumberAPI(number._id));
      onClose();
    } catch {
      // error already toasted inside the thunk
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (!isDeleting) onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">Remove Number</DialogTitle>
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
            Are you sure you want to remove{" "}
            <span className="font-semibold font-mono">{number?.phoneNumber}</span>?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This action cannot be undone. The number will be permanently deleted
            from your WhatsApp Business account.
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
            disabled={isDeleting || !number?._id}
            className="flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Deleting...
              </>
            ) : (
              "Delete Number"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteWhatsAppNumberModal;
