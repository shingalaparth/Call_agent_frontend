import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { ArrowRight, CheckCircle, CreditCard, Loader } from "lucide-react";

const PurchaseSubscriptionModal = ({
  isOpen,
  onClose,
  onPayment,
  isLoading,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-[450px] bg-card border border-border text-foreground">
        <DialogHeader className="text-center space-y-2 pb-4">
          <DialogTitle className="text-xl font-bold leading-tight">
            Start Your Voice Agent Business
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Pricing */}
          <div className="bg-muted/50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-primary">$99/month</div>
            <p className="text-xs text-muted-foreground">
              Platform + Call credits (per minute)
            </p>
          </div>

          {/* What You Get */}
          <div className="space-y-3">
            <p className="text-xl font-medium">
              Your voice agent toolkit includes:
            </p>
            <div className="space-y-2">
              {[
                "Multi-workspace management",
                "Advanced analytics & reporting",
                "White-label capabilities",
                "Priority support & API access",
              ].map((item, i) => {
                return (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 text-green-500`} />
                    <span className="text-sm">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button
            type="button"
            size="lg"
            disabled={isLoading}
            onClick={onPayment}
            className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90"
          >
            {isLoading ? (
              <Loader className="animate-spin" size={16} />
            ) : (
              <>
                <CreditCard size={16} />
                <span>Start Now - $99/month</span>
                <ArrowRight size={16} />
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PurchaseSubscriptionModal;
