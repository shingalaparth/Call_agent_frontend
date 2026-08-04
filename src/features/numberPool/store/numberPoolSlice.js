import { axiosApi } from "@/shared/utils/axios";
import toast from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const initialState = {
  searchNumbers: { loading: false, data: null },
  purchaseNumber: { loading: false, data: null },
  releaseNumber: { loading: false, data: null },
  purchasedNumbers: { loading: false, data: [] },
};

// GET all purchased numbers
export const fetchPurchasedNumbersApi =
  (payload = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        numberPoolState([{ key: "purchasedNumbers.loading", value: true }]),
      );

      const response = await axiosApi.post(
        "v1/admin/telephony-numbers/list",
        payload,
      );

      if (response) {
        dispatch(
          numberPoolState([
            { key: "purchasedNumbers.loading", value: false },
            {
              key: "purchasedNumbers.data",
              value: response?.data?.data || [],
            },
          ]),
        );
      }

      return response;
    } catch (error) {
      dispatch(
        numberPoolState([{ key: "purchasedNumbers.loading", value: false }]),
      );
      toast.error(
        error?.response?.data?.message || "Failed to fetch phone numbers",
      );
    }
  };

// GET available numbers from provider
export const searchNumbersApi = (params) => async (dispatch) => {
  try {
    dispatch(numberPoolState([{ key: "searchNumbers.loading", value: true }]));

    const query = new URLSearchParams({ countryCode: params.countryCode });
    if (params.provider) query.append("provider", params.provider);
    if (params.numberType) query.append("numberType", params.numberType);
    if (params.pattern) query.append("pattern", params.pattern);
    if (params.limit) query.append("limit", params.limit);

    const response = await axiosApi.get(`v1/number-pool/search?${query}`);

    if (response) {
      dispatch(
        numberPoolState([
          { key: "searchNumbers.loading", value: false },
          { key: "searchNumbers.data", value: response?.data?.data },
        ]),
      );
    }

    return response;
  } catch (error) {
    dispatch(numberPoolState([{ key: "searchNumbers.loading", value: false }]));
    toast.error(
      error?.response?.data?.message || "Failed to search available numbers",
    );
  }
};

// POST purchase a phone number
export const purchaseNumberApi = (payload) => async (dispatch, getState) => {
  try {
    dispatch(numberPoolState([{ key: "purchaseNumber.loading", value: true }]));

    const response = await axiosApi.post("v1/number-pool/purchase", payload);

    if (response) {
      const newNumber = response?.data?.data;
      const existing = getState().numberPool.purchasedNumbers.data ?? [];

      dispatch(
        numberPoolState([
          { key: "purchaseNumber.loading", value: false },
          { key: "purchaseNumber.data", value: newNumber },
          { key: "purchasedNumbers.data", value: [newNumber, ...existing] },
        ]),
      );

      toast.success(
        response?.data?.message || "Phone number purchased successfully!",
      );
    }

    return response;
  } catch (error) {
    dispatch(
      numberPoolState([{ key: "purchaseNumber.loading", value: false }]),
    );

    if (error?.response?.status === 402) {
      toast.error("Insufficient credit balance to purchase this number.");
    } else {
      toast.error(
        error?.response?.data?.message || "Failed to purchase phone number",
      );
    }

    throw error;
  }
};

// DELETE release a phone number
export const releaseNumberApi =
  (telephonyNumberId) => async (dispatch, getState) => {
    try {
      dispatch(
        numberPoolState([{ key: "releaseNumber.loading", value: true }]),
      );

      const response = await axiosApi.delete(
        `v1/number-pool/${telephonyNumberId}`,
      );

      if (response) {
        const updated = response?.data?.data;
        const existing = getState().numberPool.purchasedNumbers.data ?? [];
        const newList = existing.map((n) =>
          n._id === updated._id ? updated : n,
        );

        dispatch(
          numberPoolState([
            { key: "releaseNumber.loading", value: false },
            { key: "purchasedNumbers.data", value: newList },
          ]),
        );

        toast.success(
          response?.data?.message || "Phone number released successfully.",
        );
      }

      return response;
    } catch (error) {
      dispatch(
        numberPoolState([{ key: "releaseNumber.loading", value: false }]),
      );

      if (error?.response?.status === 404) {
        toast.error("Phone number not found.");
      } else if (error?.response?.status === 409) {
        toast.error("This number has already been released.");
      } else {
        toast.error(
          error?.response?.data?.message || "Failed to release phone number",
        );
      }

      throw error;
    }
  };

const numberPoolSlice = createSlice({
  name: "numberPool",
  initialState,
  reducers: {
    numberPoolState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) {
          _.set(state, obj.key, obj.value);
        }
      } else {
        _.set(state, payload.key, payload.value);
      }
    },
  },
});

export const { numberPoolState } = numberPoolSlice.actions;
export default numberPoolSlice.reducer;
