import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";
import { axiosApi } from "@/shared/utils/axios";

const initialState = {
  serverList: { loading: false, data: null },
  serverConfig: { loading: false, data: null },
  serverDetail: { loading: false, data: null },
  status: { loading: false, data: null },
};

// GET server list api
export const fetchServersApi = () => async (dispatch) => {
  try {
    dispatch(serverState([{ key: "serverList.loading", value: true }]));
    const response = await axiosApi.get(`v1/admin/integration/list`);
    if (response) {
      dispatch(
        serverState([
          { key: "serverList.loading", value: false },
          { key: "serverList.data", value: response?.data?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(serverState([{ key: "serverList.loading", value: false }]));
    console.error(error?.response?.data?.message);
    toast.error(error?.response?.data?.message || "Failed to fetch servers");
  }
};

// GET server detail
export const serverDetailApi = (id) => async (dispatch) => {
  try {
    dispatch(serverState([{ key: "serverDetail.loading", value: true }]));
    const response = await axiosApi.get(`v1/admin/integration/details/${id}`);
    if (response) {
      dispatch(
        serverState([
          { key: "serverDetail.loading", value: false },
          { key: "serverDetail.data", value: response?.data?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(serverState([{ key: "serverDetail.loading", value: false }]));
    console.error(error?.response?.data?.message);
    toast.error(error?.response?.data?.message);
  }
};

// PUT add or edit server config
export const serverConfigApi = (id, payload) => async (dispatch) => {
  try {
    dispatch(serverState([{ key: "serverConfig.loading", value: true }]));
    const response = await axiosApi.put(`v1/admin/credential/${id}`, payload);
    if (response) {
      dispatch(
        serverState([
          { key: "serverConfig.loading", value: false },
          { key: "serverConfig.data", value: response?.data?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(serverState([{ key: "serverConfig.loading", value: false }]));
    console.error(
      error?.response?.data?.message || "Failed to add server details"
    );
    toast.error(
      error?.response?.data?.message || "Failed to add server details"
    );
  }
};

// PATCH server status api
export const serverStatusApi = (id) => async (dispatch) => {
  try {
    dispatch(serverState([{ key: "status.loading", value: true }]));
    const response = await axiosApi.patch(`v1/admin/credential/status/${id}`);
    if (response) {
      dispatch(
        serverState([
          { key: "status.loading", value: false },
          { key: "status.data", value: response?.data?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(serverState([{ key: "status.loading", value: false }]));
    console.error(error?.response?.data?.message || "Failed to Update status");
    toast.error(error?.response?.data?.message || "Failed to Update status");
  }
};

const integrationSlice = createSlice({
  name: "integration",
  initialState: initialState,
  reducers: {
    serverState: (state, { payload }) => {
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

export const { serverState } = integrationSlice.actions;

const { reducer } = integrationSlice;

export default reducer;
