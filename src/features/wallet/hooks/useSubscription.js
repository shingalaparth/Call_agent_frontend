import { createSubscriptionAPI } from "@/features/wallet/store/subscriptionSlice";
import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";

export const useSubscription = () => {
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);

  const onPayment = useCallback(() => {
    if (isLoading) return;

    setIsLoading(true);

    dispatch(createSubscriptionAPI())
      .then(({ data = {} }) => {
        if (data?.status_code === 200) {
          window.location.href = data?.data;
        }
      })
      .catch(() => {})
      .finally(() => {
        setTimeout(() => setIsLoading(false), 500);
      });
  }, [isLoading, dispatch]);

  return { onPayment, isLoading };
};
