import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/constants/pagination";
import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";

const initialState = {
  organizationPaymentHistory: { loading: false, data: [] },
  organizationCreditHistory: { loading: false, data: [] },
  predefinedCreditListData: { loading: false, data: null },
  cancelSubscriptionData: { loading: false, data: null },
};

// GET predefined credit list
export const predefinedCreditListAPI = () => async (dispatch) => {
  try {
    dispatch(
      walletState([{ key: "predefinedCreditListData.loading", value: true }]),
    );
    const response = await axiosApi.get(`v1/admin/payment/predefined-credits`);
    if (response) {
      dispatch(
        walletState([
          { key: "predefinedCreditListData.loading", value: false },
          {
            key: "predefinedCreditListData.data",
            value: response?.data?.data?.products,
          },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      walletState([{ key: "predefinedCreditListData.loading", value: false }]),
    );
    toast.error(
      error?.response?.data?.message ||
        "Failed to fetch predefined credit list",
    );
  }
};

// GET organization payment history
export const fetchOrganizationPaymentHistoryAPI =
  ({ page = DEFAULT_PAGE, limit = DEFAULT_PAGE_SIZE } = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        walletState([
          { key: "organizationPaymentHistory.loading", value: true },
        ]),
      );

      const query = new URLSearchParams({ page, limit });

      const response = await axiosApi.get(
        `v1/admin/transaction/organization?${query}`,
      );

      if (response) {
        dispatch(
          walletState([
            { key: "organizationPaymentHistory.loading", value: false },
            {
              key: "organizationPaymentHistory.data",
              value: response?.data?.data,
            },
          ]),
        );
      }

      return response;
    } catch (error) {
      dispatch(
        walletState([
          { key: "organizationPaymentHistory.loading", value: false },
        ]),
      );

      console.error(
        error?.response?.data?.message ||
          "Failed to fetch organization payment history",
      );
      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch organization payment history",
      );
    }
  };

export const fetchOrganizationCreditHistoryAPI =
  (body = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        walletState([
          { key: "organizationCreditHistory.loading", value: true },
        ]),
      );

      const payload = {
        page: body.page,
        limit: body.limit,
        sort: body.sort || undefined,
        search: body.search || undefined,
        success_evaluation: body.success_evaluation,
        call_direction: body.call_direction,
        start_date: body.startDate,
        end_date: body.endDate,
        start_duration: body.start_duration,
        end_duration: body.end_duration,
      };

      const response = await axiosApi.post(
        `v1/admin/credits/organization`,
        payload,
      );

      if (response) {
        dispatch(
          walletState([
            { key: "organizationCreditHistory.loading", value: false },
            {
              key: "organizationCreditHistory.data",
              value: response?.data?.data,
            },
          ]),
        );
      }

      return response;
    } catch (error) {
      dispatch(
        walletState([
          { key: "organizationCreditHistory.loading", value: false },
        ]),
      );

      console.error(
        error?.response?.data?.message ||
          "Failed to fetch organization credit history",
      );
      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch organization credit history",
      );
    }
  };

// POST cancel organization subscription
export const cancelSubscriptionAPI = () => async (dispatch) => {
  try {
    dispatch(
      walletState([{ key: "cancelSubscriptionData.loading", value: true }]),
    );
    const response = await axiosApi.post(
      `v1/admin/payment/organization/cancel-subscription`,
    );
    if (response) {
      dispatch(
        walletState([
          { key: "cancelSubscriptionData.loading", value: false },
          { key: "cancelSubscriptionData.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      walletState([{ key: "cancelSubscriptionData.loading", value: false }]),
    );
    toast.error(
      error?.response?.data?.message || "Failed to cancel the subscription",
    );
  }
};

const walletSlice = createSlice({
  name: "wallet",
  initialState: initialState,
  reducers: {
    walletState: (state, { payload }) => {
      const applyValue = (current, value) =>
        typeof value === "function" ? value(current) : value;

      if (Array.isArray(payload)) {
        for (const { key, value } of payload) {
          const currentValue = _.get(state, key);
          _.set(state, key, applyValue(currentValue, value));
        }
      } else {
        const currentValue = _.get(state, payload.key);
        _.set(state, payload.key, applyValue(currentValue, payload.value));
      }
    },
  },
});

export const { walletState } = walletSlice.actions;

const { reducer } = walletSlice;

export default reducer;
