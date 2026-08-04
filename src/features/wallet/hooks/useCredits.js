import { buyOrganizationCreditsApi } from "@/features/organization/store/organizationSlice";
import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";

export const useCredits = () => {
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);

  const setState = (state) => {
    if (state) {
      setIsLoading(state);
    } else {
      setTimeout(() => setIsLoading(state), 500);
    }
  };

  const onPayment = useCallback(
    ({ creditId }) => {
      if (!creditId) {
        setState(false);
        return;
      }

      setState(true);

      dispatch(buyOrganizationCreditsApi(creditId))
        .then((res) => {
          if (res?.data?.status_code === 200) {
            window.location.href = res?.data?.data;
          }
        })
        .catch(() => {})
        .finally(() => {
          setTimeout(() => setState(false), 500);
        });
    },
    [dispatch],
  );

  return { onPayment, isLoading };
};
