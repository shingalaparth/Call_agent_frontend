import { useWhatsAppNumberProfileForm } from "@/features/whatsappNumbers/hooks/useWhatsAppNumberProfileForm";
import { fetchWhatsappNumberDetailAPI } from "@/features/whatsappNumbers/store/whatsappNumbersSlice";
import { VERTICAL_OPTIONS } from "@/features/whatsappNumbers/utils/validation";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Skeleton } from "@/shared/ui/skeleton";
import { Pencil } from "lucide-react";
import { useEffect } from "react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

const EditWhatsAppNumberModal = ({ open, onClose, number }) => {
  const dispatch = useDispatch();
  const { whatsappNumberDetail } = useSelector((s) => s.whatsappNumbers);

  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    hasAnyValue,
    populateForm,
    onSubmit,
  } = useWhatsAppNumberProfileForm({ onSuccess: onClose });

  // Fetch full detail (with profileInfo) when modal opens
  useEffect(() => {
    if (open && number?._id) {
      dispatch(fetchWhatsappNumberDetailAPI(number._id));
    }
  }, [open, number?._id, dispatch]);

  // Populate form once detail loads
  useEffect(() => {
    if (whatsappNumberDetail.data) {
      populateForm(whatsappNumberDetail.data.profileInfo);
    }
  }, [whatsappNumberDetail.data, populateForm]);

  const isDetailLoading = whatsappNumberDetail.loading;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pencil className="h-4 w-4 text-primary" />
            Edit Business Profile
          </DialogTitle>
        </DialogHeader>

        <div className="text-sm text-muted-foreground font-mono -mt-1 mb-1">
          {number?.phoneNumber}
          {number?.displayName && (
            <span className="ml-2 text-foreground font-sans font-medium not-italic">
              · {number.displayName}
            </span>
          )}
        </div>

        {isDetailLoading ? (
          <div className="space-y-4 py-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit((data) => onSubmit(number._id, data))}
            className="space-y-4 max-h-[60vh] overflow-y-auto pr-1"
          >
            <div className="space-y-1.5">
              <Label htmlFor="about">About</Label>
              <textarea
                id="about"
                rows={2}
                placeholder="Short description of your business"
                {...register("about")}
                className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                rows={3}
                placeholder="Detailed business description"
                {...register("description")}
                className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="address">Address</Label>
              <textarea
                id="address"
                rows={2}
                placeholder="Business address"
                {...register("address")}
                className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="support@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="vertical">Industry / Vertical</Label>
              <select
                id="vertical"
                {...register("vertical")}
                className="w-full h-10 rounded-lg border border-border bg-input px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select industry</option>
                {VERTICAL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="websitesRaw">
                Websites{" "}
                <span className="text-muted-foreground text-xs font-normal">
                  (one per line)
                </span>
              </Label>
              <textarea
                id="websitesRaw"
                rows={3}
                placeholder={"https://example.com\nhttps://shop.example.com"}
                {...register("websitesRaw")}
                className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
                disabled={!hasAnyValue || isSubmitting}
              >
                {isSubmitting && (
                  <FiLoader className="animate-spin mr-2 h-4 w-4" />
                )}
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EditWhatsAppNumberModal;
