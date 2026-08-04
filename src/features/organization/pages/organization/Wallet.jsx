import CreditHistory from "@/features/organization/components/CreditHistory";
import PaymentHistory from "@/features/organization/components/PaymentHistory";
import PurchaseSubscriptionModal from "@/features/organization/components/PurchaseSubscriptionModal";
import { getOrganizationDetailAPI } from "@/features/organization/store/organizationSlice";
import BuyCreditsModal from "@/features/wallet/components/BuyCreditsModal";
import { useSubscription } from "@/features/wallet/hooks/useSubscription";
import { cancelSubscriptionAPI } from "@/features/wallet/store/walletSlice";
import { convertCredit } from "@/features/wallet/utils/credit";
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
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { formatDate } from "@/shared/utils/date";
import {
  Calendar,
  CreditCard,
  DollarSign,
  Loader,
  TrendingDown,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const WalletPage = () => {
  const dispatch = useDispatch();

  const { organizationDetail } = useSelector((state) => state?.organization);
  const { cancelSubscriptionData } = useSelector((state) => state?.wallet);

  const [isBuyCreditsModalOpen, setIsBuyCreditsModalOpen] = useState(false);
  const [isCancelConfirmOpen, setIsCancelConfirmOpen] = useState(false);
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [currentCreditBalance, setCurrentCreditBalance] = useState(0);

  const { onPayment, isLoading: paymentLoading } = useSubscription();

  const isAffiliated = organizationDetail?.data?.isAffiliated;

  const subscription = useMemo(
    () => ({
      active:
        isAffiliated === false ||
        organizationDetail?.data?.subscription?.status === "active",
      id: organizationDetail?.data?.subscription?.subscriptionId,
      info: organizationDetail?.data?.subscription,
    }),
    [organizationDetail?.data?.subscription, isAffiliated],
  );

  const handleCancelSubscription = async () => {
    await dispatch(cancelSubscriptionAPI());
    await dispatch(getOrganizationDetailAPI());
    setIsCancelConfirmOpen(false);
  };

  useEffect(() => {
    setCurrentCreditBalance(
      convertCredit(organizationDetail?.data?.credit_balance ?? 0),
    );
  }, [organizationDetail]);

  const isNegativeBalance = Number(currentCreditBalance) < 0;

  return (
    <div className="h-full overflow-y-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Wallet</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your credits, subscription, and billing history
          </p>
        </div>
        {subscription.active ? (
          <Button
            className="flex items-center gap-2 flex-shrink-0"
            onClick={() => setIsBuyCreditsModalOpen(true)}
          >
            <CreditCard className="h-4 w-4" />
            Buy Credits
          </Button>
        ) : (
          <Button
            className="flex items-center gap-2 flex-shrink-0"
            onClick={() => setIsPurchaseModalOpen(true)}
            disabled={paymentLoading}
          >
            <CreditCard className="h-4 w-4" />
            Purchase Subscription
          </Button>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Card 1: Credit Balance */}
        <div className="bg-card rounded-xl p-5 flex items-center gap-4 border border-border">
          <div className="bg-primary/10 rounded-lg p-3 flex-shrink-0">
            <CreditCard className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Credit Balance</p>
            <p
              className={`text-2xl font-bold ${
                isNegativeBalance ? "text-destructive" : "text-primary"
              }`}
            >
              {currentCreditBalance}
              <span className="text-sm font-normal text-muted-foreground ml-1 lowercase">
                credits
              </span>
            </p>
          </div>
        </div>

        {/* Card 2: Subscription */}
        <div className="bg-card rounded-xl p-5 flex items-center justify-between gap-4 border border-border">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 rounded-lg p-3 flex-shrink-0">
              <TrendingDown className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Subscription</p>
              <p
                className={`text-2xl font-bold ${
                  subscription.active
                    ? "text-emerald-500"
                    : "text-muted-foreground"
                }`}
              >
                {subscription.active ? "Active" : "Inactive"}
              </p>
              {subscription.active && subscription.info?.cancelledAt && (
                <p className="text-[10px] text-destructive font-medium mt-0.5">
                  Canceled - Ends{" "}
                  {formatDate(
                    subscription.info?.subscriptionDetails?.next_billing_date,
                  )}
                </p>
              )}
            </div>
          </div>
          {subscription.active && !subscription.info?.cancelledAt && (
            <Button
              variant="outline"
              size="xs"
              className="text-xs text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive h-8 px-3"
              onClick={() => setIsCancelConfirmOpen(true)}
              disabled={cancelSubscriptionData?.loading}
            >
              Cancel
            </Button>
          )}
        </div>

        {/* Card 3: Next Billing Date */}
        <div className="bg-card rounded-xl p-5 flex items-center gap-4 border border-border">
          <div className="bg-primary/10 rounded-lg p-3 flex-shrink-0">
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Next Billing Date</p>
            <p className="text-2xl font-bold text-card-foreground">
              {subscription.active
                ? formatDate(
                    subscription.info?.subscriptionDetails?.next_billing_date,
                  )
                : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Transaction History
          </CardTitle>
          <CardDescription>
            View your credit usage and payment records
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="credit">
            <div className="px-6">
              <TabsList>
                <TabsTrigger value="credit" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Credit History
                </TabsTrigger>
                <TabsTrigger
                  value="payment"
                  className="flex items-center gap-2"
                >
                  <DollarSign className="h-4 w-4" />
                  Payment History
                </TabsTrigger>
              </TabsList>
            </div>
            <div className="px-6 pb-6 pt-4">
              <TabsContent value="credit" className="mt-0">
                <CreditHistory />
              </TabsContent>
              <TabsContent value="payment" className="mt-0">
                <PaymentHistory />
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>

      <BuyCreditsModal
        isOpen={isBuyCreditsModalOpen}
        onClose={() => setIsBuyCreditsModalOpen(false)}
      />

      {isPurchaseModalOpen && (
        <PurchaseSubscriptionModal
          isOpen={isPurchaseModalOpen}
          isLoading={paymentLoading}
          onClose={() => setIsPurchaseModalOpen(false)}
          onPayment={onPayment}
        />
      )}

      <AlertDialog
        open={isCancelConfirmOpen}
        onOpenChange={setIsCancelConfirmOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Subscription</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel your subscription? Your access
              will continue until the end of the current billing period.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={cancelSubscriptionData?.loading}>
              Keep Subscription
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelSubscription}
              disabled={cancelSubscriptionData?.loading}
              className="bg-destructive/50 text-destructive-foreground hover:bg-destructive/90"
            >
              {cancelSubscriptionData?.loading ? (
                <>
                  <Loader className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                "Yes, Cancel"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default WalletPage;
