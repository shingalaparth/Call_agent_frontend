import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { axiosApi } from "@/shared/utils/axios";

const initialState = {
  flows: { loading: false, data: null },
  calls: { loading: false, data: null },
};

export const fetchShowcaseFlows = () => async (dispatch) => {
  try {
    dispatch(showcaseState([{ key: "flows.loading", value: true }]));
    const response = await axiosApi.get("v1/showcase/flows");
    if (response) {
      dispatch(
        showcaseState([
          { key: "flows.loading", value: false },
          { key: "flows.data", value: response?.data?.data?.flows || [] },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(showcaseState([{ key: "flows.loading", value: false }]));
    console.error(error?.response?.data?.message || "Failed to fetch showcase flows");
  }
};

export const fetchShowcaseCalls = () => async (dispatch) => {
  try {
    dispatch(showcaseState([{ key: "calls.loading", value: true }]));
    const response = await axiosApi.get("v1/showcase/calls");
    if (response) {
      dispatch(
        showcaseState([
          { key: "calls.loading", value: false },
          { key: "calls.data", value: response?.data?.data?.calls || [] },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(showcaseState([{ key: "calls.loading", value: false }]));
    console.error(error?.response?.data?.message || "Failed to fetch showcase calls");
  }
};

const showcaseSlice = createSlice({
  name: "showcase",
  initialState,
  reducers: {
    showcaseState: (state, { payload }) => {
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

export const { showcaseState } = showcaseSlice.actions;

const { reducer } = showcaseSlice;

export default reducer;
