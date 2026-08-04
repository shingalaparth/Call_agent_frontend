import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";

const ConfirmActionDialog = ({ open, onOpenChange, actionType, onConfirm }) => {
  const config = {
    start: {
      title: "Start Campaign",
      description: "Are you sure you want to start this campaign?",
      confirmText: "Start",
      confirmVariant: "default",
    },
    pause: {
      title: "Pause Campaign",
      description: "Are you sure you want to pause this campaign?",
      confirmText: "Pause",
      confirmVariant: "destructive",
    },
    resume: {
      title: "Resume Campaign",
      description: "Are you sure you want to resume this campaign?",
      confirmText: "Resume",
      confirmVariant: "default",
    },
  }[actionType] || {
    title: "Confirm Action",
    description: "Are you sure you want to proceed?",
    confirmText: "Confirm",
    confirmVariant: "default",
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{config.title}</AlertDialogTitle>
          <AlertDialogDescription>{config.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={
              config.confirmVariant === "destructive"
                ? "bg-destructive/50 text-destructive-foreground hover:bg-destructive/90"
                : ""
            }
          >
            {config.confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmActionDialog;
