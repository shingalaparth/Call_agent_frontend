import { useState } from "react";
import { useDispatch } from "react-redux";
import { Loader2, X } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { deleteWhatsappAssistantAPI } from "@/features/whatsappAssistant/store/whatsappAssistantSlice";

const DeleteWhatsAppAssistantModal = ({ open, setOpen, assistant }) => {
  const dispatch = useDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!assistant?._id) return;
    setIsDeleting(true);
    const ok = await dispatch(deleteWhatsappAssistantAPI(assistant._id));
    setIsDeleting(false);
    if (ok) setOpen(false);
  };

  const handleClose = () => {
    if (!isDeleting) setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-destructive">Delete Assistant</DialogTitle>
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
            <span className="font-semibold">&quot;{assistant?.name}&quot;</span>?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This will permanently delete this WhatsApp assistant along with all its sessions and chat history. This action cannot be undone.
          </p>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting || !assistant?._id}
            className="flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete Assistant"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteWhatsAppAssistantModal;
