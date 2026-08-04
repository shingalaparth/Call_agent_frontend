import { deleteFileApi, getFilesApi } from "@/features/knowledgeBase/store/knowledgeBaseSlice";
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

const DeleteFileModal = ({ open, setOpen, file }) => {
  const dispatch = useDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!file?.collectionName) return;

    setIsDeleting(true);
    try {
      const response = await dispatch(deleteFileApi(file.collectionName));
      if (response && !response.error) {
        dispatch(getFilesApi());
        setOpen(false);
      }
    } catch (error) {
      console.error("Error deleting file:", error);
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
          <DialogTitle className="text-destructive">Delete File</DialogTitle>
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
            <span className="font-semibold">&quot;{file?.fileName}&quot;</span>?
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            This action cannot be undone. The file will be permanently removed.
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
            disabled={isDeleting || !file?.collectionName}
            className="flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Deleting...
              </>
            ) : (
              "Delete File"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteFileModal;
