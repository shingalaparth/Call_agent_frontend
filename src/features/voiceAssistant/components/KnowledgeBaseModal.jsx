import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Label } from "@/shared/ui/label";
import { BookOpen, X } from "lucide-react";
import { useEffect, useState } from "react";
import { FiLoader } from "react-icons/fi";
import { useSelector } from "react-redux";

const KnowledgeBaseModal = ({ isOpen, onClose, onSave, initialData = [] }) => {
  const filesData = useSelector((state) => state.knowledgeBase.getFiles);

  const [selectedFileIds, setSelectedFileIds] = useState(
    Array.isArray(initialData) ? initialData : [],
  );

  useEffect(() => {
    if (isOpen) {
      setSelectedFileIds(Array.isArray(initialData) ? initialData : []);
    }
  }, [isOpen, initialData]);

  const completedFiles =
    filesData?.data?.filter((f) => f.status === "completed") || [];

  const allSelected =
    completedFiles.length > 0 &&
    selectedFileIds.length === completedFiles.length;

  const handleToggle = (id) => {
    setSelectedFileIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const handleToggleAll = () => {
    if (allSelected) {
      setSelectedFileIds([]);
    } else {
      setSelectedFileIds(completedFiles.map((f) => f.collectionName));
    }
  };

  const handleSave = () => {
    onSave(selectedFileIds);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(val) => !val && onClose()}>
      <DialogContent
        className="w-[95vw] !max-w-2xl mx-auto bg-card backdrop-blur-sm border border-border text-foreground max-h-[95vh] overflow-hidden flex flex-col p-0"
        showCloseButton={false}
      >
        <DialogHeader className="p-6 pb-0 relative">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Knowledge Base Configuration
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 h-8 w-8 hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filesData?.loading ? (
            <div className="flex items-center justify-center py-8">
              <FiLoader className="animate-spin text-primary" size={24} />
              <span className="text-foreground ml-3">Loading files...</span>
            </div>
          ) : !completedFiles.length ? (
            <div className="flex flex-col items-center justify-center py-10 gap-4">
              <p className="text-muted-foreground text-center">
                No files available.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b pb-3">
                <Checkbox
                  id="kb-select-all"
                  checked={allSelected}
                  onCheckedChange={handleToggleAll}
                />
                <Label
                  htmlFor="kb-select-all"
                  className="font-medium text-foreground"
                >
                  Select All ({completedFiles.length} files)
                </Label>
              </div>

              <div className="space-y-2">
                {completedFiles.map((file) => (
                  <div
                    key={file._id}
                    className="flex items-center gap-3 p-3 border border-border/50 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
                  >
                    <Checkbox
                      id={`kb-file-${file._id}`}
                      checked={selectedFileIds.includes(file.collectionName)}
                      onCheckedChange={() => handleToggle(file.collectionName)}
                    />
                    <Label
                      htmlFor={`kb-file-${file._id}`}
                      className="flex-1 truncate font-medium text-foreground cursor-pointer"
                      title={file.fileName}
                    >
                      {file.fileName}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="p-6 pt-2 border-t border-border/50 bg-muted/20">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto h-11"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="w-full sm:w-auto h-11 min-w-[120px]"
            disabled={!completedFiles.length}
          >
            Save Configuration
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default KnowledgeBaseModal;
