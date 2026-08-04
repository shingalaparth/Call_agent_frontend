import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";
import { axiosApi } from "@/shared/utils/axios";

const initialState = {
  createSubscription: { loading: false },
};

// POST create subscription api
export const createSubscriptionAPI = () => async (dispatch) => {
  try {
    dispatch(
      subscriptionState([{ key: "createSubscription.loading", value: true }])
    );
    const response = await axiosApi.post(
      `v1/admin/payment/organization/create-subscription`
    );
    if (response) {
      dispatch(
        subscriptionState([{ key: "createSubscription.loading", value: false }])
      );
    }
    return response;
  } catch (error) {
    dispatch(
      subscriptionState([{ key: "createSubscription.loading", value: false }])
    );
    toast.error(error?.response?.data?.message || "Something went wrong");
  }
};

const subscriptionSlice = createSlice({
  name: "subscription",
  initialState: initialState,
  reducers: {
    subscriptionState: (state, { payload }) => {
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

export const { subscriptionState } = subscriptionSlice.actions;

const { reducer } = subscriptionSlice;

export default reducer;
