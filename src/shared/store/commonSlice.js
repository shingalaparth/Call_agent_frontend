import { axiosApi } from "@/shared/utils/axios";
import { getFrontendVersion } from "@/shared/utils/frontendVersion";
import { createSlice } from "@reduxjs/toolkit";
import set from "lodash/set";

const initialState = {
  shortLink: { linkLoader: false },
  backendVersion: { versionLoader: false, version: null },
  frontendVersion: getFrontendVersion(),
  incomingCall: { loading: false },
};

// Create short link via API
export const shortLinkApi = (link) => async (dispatch) => {
  try {
    dispatch(commonState([{ key: "shortLink.linkLoader", value: true }]));
    const response = await axiosApi.post(`v1/link-shortener`, {
      link,
    });
    dispatch(commonState([{ key: "shortLink.linkLoader", value: false }]));
    return response.data;
  } catch (error) {
    console.error("Failed to generate short link:", error);
    dispatch(commonState([{ key: "shortLink.linkLoader", value: false }]));
    throw error;
  }
};

// get backend version
export const backendVersionApi = () => async (dispatch) => {
  try {
    dispatch(
      commonState([{ key: "backendVersion.versionLoader", value: true }]),
    );
    const response = await axiosApi.get(`v1/version`);
    dispatch(
      commonState([{ key: "backendVersion.versionLoader", value: false }]),
    );
    dispatch(
      commonState([
        { key: "backendVersion.version", value: response.data.data.version },
      ]),
    );
    return response;
  } catch (error) {
    console.error("Failed to generate short link:", error);
    dispatch(
      commonState([{ key: "backendVersion.versionLoader", value: false }]),
    );
    throw error;
  }
};

// accept call api and get token
export const acceptCallApi = (payload) => async (dispatch) => {
  try {
    dispatch(commonState([{ key: "incomingCall.loading", value: true }]));
    const response = await axiosApi.post(`v1/admin/handoff/accept`, payload);
    dispatch(commonState([{ key: "incomingCall.loading", value: false }]));
    return response.data;
  } catch (error) {
    dispatch(commonState([{ key: "incomingCall.loading", value: false }]));
    throw error;
  }
};

const commonSlice = createSlice({
  name: "common",
  initialState: initialState,
  reducers: {
    commonState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) {
          set(state, obj.key, obj.value);
        }
      } else {
        set(state, payload.key, payload.value);
      }
    },
  },
});

export const { commonState } = commonSlice.actions;

const { reducer } = commonSlice;

export default reducer;
