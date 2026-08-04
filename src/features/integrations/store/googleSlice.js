import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { axiosApi } from "@/shared/utils/axios";
import toast from "react-hot-toast";

const initialState = {
  googleUrl: { loading: false, data: null },
};

// GET google calendar connect api
export const fetchGoogleApi = (id) => async (dispatch) => {
  try {
    dispatch(googleState([{ key: "googleUrl.loading", value: true }]));
    const response = await axiosApi.get(`v1/admin/google/generate-url/${id}`);
    if (response) {
      dispatch(googleState([{ key: "googleUrl.loading", value: false }]));
    }
    return response;
  } catch (error) {
    dispatch(googleState([{ key: "googleUrl.loading", value: false }]));
    console.error(error?.response?.data?.message);
    toast.error(
      error?.response?.data?.message || "Failed to connect to server"
    );
  }
};

const googleSlice = createSlice({
  name: "google",
  initialState: initialState,
  reducers: {
    googleState: (state, { payload }) => {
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

export const { googleState } = googleSlice.actions;

const { reducer } = googleSlice;

export default reducer;
