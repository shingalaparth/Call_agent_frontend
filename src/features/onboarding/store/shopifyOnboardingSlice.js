import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";
import { axiosApi } from "@/shared/utils/axios";

const initialState = {
  onboardShopify: { loading: false, data: null },
};

export const onboardShopifyApi = (payload) => async (dispatch) => {
  try {
    dispatch(shopifyOnboardingState([{ key: "onboardShopify.loading", value: true }]));
    const response = await axiosApi.post(`/v2/workspace/onboard/shopify-store`, payload);
    if (response) {
      dispatch(
        shopifyOnboardingState([
          { key: "onboardShopify.loading", value: false },
          { key: "onboardShopify.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(shopifyOnboardingState([{ key: "onboardShopify.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to onboard. Please try again.");
    throw error;
  }
};

const shopifyOnboardingSlice = createSlice({
  name: "shopifyOnboarding",
  initialState,
  reducers: {
    shopifyOnboardingState: (state, { payload }) => {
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

export const { shopifyOnboardingState } = shopifyOnboardingSlice.actions;
export default shopifyOnboardingSlice.reducer;
