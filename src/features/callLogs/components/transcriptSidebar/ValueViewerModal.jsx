import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";

const ValueViewerModal = ({ open, onOpenChange, data, label }) => {
  const handleClose = () =>
    onOpenChange({ open: false, data: null, label: "" });

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto z-[200]">
        <DialogHeader>
          <DialogTitle>{label || "Details"}</DialogTitle>
        </DialogHeader>

        <pre className="text-sm bg-muted p-4 rounded overflow-auto whitespace-pre-wrap">
          {data
            ? typeof data === "string"
              ? data
              : JSON.stringify(data, null, 2)
            : "No data"}
        </pre>
      </DialogContent>
    </Dialog>
  );
};

export default ValueViewerModal;
