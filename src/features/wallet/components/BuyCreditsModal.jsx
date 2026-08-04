import { useCredits } from "@/features/wallet/hooks/useCredits";
import { predefinedCreditListAPI } from "@/features/wallet/store/walletSlice";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Label } from "@/shared/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";

const schema = z.object({
  creditId: z.string().min(1, "Please select an amount"),
});

const BuyCreditsModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  const { onPayment, isLoading } = useCredits();
  const { predefinedCreditListData } = useSelector((state) => state?.wallet);

  const [selectedCredit, setSelectedCredit] = useState(null);

  const {
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { creditId: "" },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const creditId = watch("creditId");

  const handleClose = () => {
    reset();
    setSelectedCredit(null);
    onClose();
  };

  const onSubmit = (data) => {
    onPayment({ creditId: data.creditId });
  };

  useEffect(() => {
    dispatch(predefinedCreditListAPI());
  }, [dispatch]);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-[95vw] !max-w-md mx-auto bg-card backdrop-blur-sm border border-border text-foreground max-h-[90vh] overflow-y-auto">
        <DialogHeader className="relative">
          <DialogTitle className="text-foreground text-xl sm:text-2xl pr-10">
            Buy Credits
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 sm:space-y-6 mt-4"
        >
          <div className="space-y-2">
            <Label className="text-foreground text-sm sm:text-base">
              Select credit amount
              <span aria-hidden="true" className="text-destructive">
                *
              </span>
            </Label>

            <div
              className="grid grid-cols-4 gap-2"
              role="group"
              aria-label="Credit amounts"
            >
              {predefinedCreditListData?.data?.map((rate) => (
                <Button
                  key={rate?._id}
                  type="button"
                  variant={creditId === rate?._id ? "default" : "outline"}
                  disabled={predefinedCreditListData?.loading || isLoading}
                  aria-pressed={creditId === rate?._id}
                  onClick={() => {
                    setValue("creditId", rate?._id, { shouldValidate: true });
                    setSelectedCredit(rate?.credits);
                  }}
                >
                  $ {rate?.price / 100}
                </Button>
              ))}
            </div>
          </div>
          {errors.creditId && (
            <p className="text-sm text-red-500 mt-1">
              {errors.creditId.message}
            </p>
          )}

          <div className="text-sm text-muted-foreground space-y-1">
            {selectedCredit && (
              <p>
                <b>•</b> You will get<b className="px-0.5">{selectedCredit}</b>
                credits
              </p>
            )}
            {predefinedCreditListData?.data?.creditRate && (
              <p>
                <b>•</b> Each minute costs
                <b className="px-0.5">
                  {predefinedCreditListData?.data?.creditRate}
                </b>
                cents.
              </p>
            )}
            <p>
              <b>•</b> Credits will be added to your account immediately
            </p>
          </div>

          <DialogFooter className="pt-4 flex flex-col md:flex-row gap-2">
            <Button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="w-full sm:w-auto order-2 sm:order-1 bg-secondary border border-border text-secondary-foreground hover:bg-secondary/80 text-sm sm:text-base"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !creditId}
              className="w-full sm:w-auto order-1 sm:order-2 bg-primary border border-border text-primary-foreground hover:bg-primary/90 text-sm sm:text-base"
            >
              {isLoading ? (
                <FiLoader className="animate-spin" size={16} />
              ) : (
                <Wallet className="h-5 w-5" />
              )}
              Buy Credits
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BuyCreditsModal;
