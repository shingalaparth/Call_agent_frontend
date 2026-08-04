import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";

const initialState = {
  toolList: { loading: false, data: null },
  createTool: { loading: false },
  updateTool: { loading: false },
  deleteTool: { loading: false },
};

export const fetchApiToolsApi = () => async (dispatch) => {
  try {
    dispatch(apiToolsState([{ key: "toolList.loading", value: true }]));
    const response = await axiosApi.get("v1/admin/tool/api");
    if (response) {
      dispatch(
        apiToolsState([
          { key: "toolList.loading", value: false },
          { key: "toolList.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(apiToolsState([{ key: "toolList.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to fetch API tools");
  }
};

export const createApiToolApi = (payload) => async (dispatch) => {
  try {
    dispatch(apiToolsState([{ key: "createTool.loading", value: true }]));
    const response = await axiosApi.post("v1/admin/tool/api", payload);
    dispatch(apiToolsState([{ key: "createTool.loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(apiToolsState([{ key: "createTool.loading", value: false }]));
    if (error?.response?.status === 409) {
      return { conflict: true };
    }
    toast.error(error?.response?.data?.message || "Failed to create API tool");
  }
};

export const updateApiToolApi = (toolId, payload) => async (dispatch) => {
  try {
    dispatch(apiToolsState([{ key: "updateTool.loading", value: true }]));
    const response = await axiosApi.put(`v1/admin/tool/api/${toolId}`, payload);
    dispatch(apiToolsState([{ key: "updateTool.loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(apiToolsState([{ key: "updateTool.loading", value: false }]));
    if (error?.response?.status === 409) {
      return { conflict: true };
    }
    toast.error(error?.response?.data?.message || "Failed to update API tool");
  }
};


export const deleteApiToolApi = (toolId) => async (dispatch) => {
  try {
    dispatch(apiToolsState([{ key: "deleteTool.loading", value: true }]));
    const response = await axiosApi.delete(`v1/admin/tool/api/${toolId}`);
    dispatch(apiToolsState([{ key: "deleteTool.loading", value: false }]));
    return response;
  } catch (error) {
    dispatch(apiToolsState([{ key: "deleteTool.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to delete API tool");
  }
};

const apiToolsSlice = createSlice({
  name: "apiTools",
  initialState,
  reducers: {
    apiToolsState: (state, { payload }) => {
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

export const { apiToolsState } = apiToolsSlice.actions;
export default apiToolsSlice.reducer;
