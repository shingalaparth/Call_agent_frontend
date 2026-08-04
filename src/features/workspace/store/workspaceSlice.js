import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";

const initialState = {
  addWorkspace: { loading: false, data: null },
  updateWorkspace: { loading: false, data: null },
  workspaceList: { loading: false, data: [] },
  deleteWorkspace: { loading: false, data: null },
  onboardWorkspace: { loading: false, data: null },
  onboardShopify: { loading: false, data: null },
  workspaceDetail: { loading: false, data: null },
  adminWorkspaceList: { loading: false, data: [] },
};

// GET workspace list
export const getWorkspaceListAPI = () => async (dispatch) => {
  try {
    dispatch(workspaceState([{ key: "workspaceList.loading", value: true }]));
    const response = await axiosApi.get(`v2/workspace`);
    if (response) {
      dispatch(
        workspaceState([
          { key: "workspaceList.loading", value: false },
          { key: "workspaceList.data", value: response.data.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(workspaceState([{ key: "workspaceList.loading", value: false }]));
    console.error(error?.response?.data?.message);
    return { error: true, message: error?.response?.data?.message };
  }
};

// GET workspaces for a specific org — used by Admin Dashboard filters only.
// Reuses v2/workspace but scopes the organization header to this single request
export const getAdminWorkspacesByOrgAPI =
  (organizationId) => async (dispatch) => {
    try {
      dispatch(
        workspaceState([
          { key: "adminWorkspaceList.loading", value: true },
          { key: "adminWorkspaceList.data", value: [] },
        ]),
      );
      const response = await axiosApi.get(`v2/workspace`, {
        headers: { organization: organizationId },
      });
      if (response) {
        dispatch(
          workspaceState([
            { key: "adminWorkspaceList.loading", value: false },
            {
              key: "adminWorkspaceList.data",
              value: response?.data?.data || [],
            },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(
        workspaceState([{ key: "adminWorkspaceList.loading", value: false }]),
      );
      console.error(error?.response?.data?.message);
    }
  };

// POST create workspace
export const createWorkspace = (payload) => async (dispatch) => {
  try {
    dispatch(workspaceState([{ key: "addWorkspace.loading", value: true }]));
    const response = await axiosApi.post(`v2/workspace`, payload);
    if (response) {
      dispatch(
        workspaceState([
          { key: "addWorkspace.loading", value: false },
          { key: "addWorkspace.data", value: response?.data?.data },
        ]),
      );
      toast.success("Workspace Created successfully!");
    }
    return response;
  } catch (error) {
    dispatch(workspaceState([{ key: "addWorkspace.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to create workspace");
  }
};

// POST onboard workspace by variant (school, custom, etc.)
export const onboardWorkspace = (payload, variant) => async (dispatch) => {
  try {
    dispatch(
      workspaceState([{ key: "onboardWorkspace.loading", value: true }]),
    );
    const response = await axiosApi.post(
      `v2/workspace/onboard/${variant}`,
      payload,
    );
    if (response) {
      dispatch(
        workspaceState([
          { key: "onboardWorkspace.loading", value: false },
          { key: "onboardWorkspace.data", value: response?.data?.data },
        ]),
      );
      toast.success("Workspace Created successfully!");
      dispatch(getWorkspaceListAPI());
    }
    return response;
  } catch (error) {
    dispatch(
      workspaceState([{ key: "onboardWorkspace.loading", value: false }]),
    );
    toast.error(error?.response?.data?.message || "Failed to create workspace");
    throw error;
  }
};

// POST onboard shopify workspace
export const onboardShopify = (payload) => async (dispatch) => {
  try {
    dispatch(workspaceState([{ key: "onboardShopify.loading", value: true }]));
    const response = await axiosApi.post(
      `v2/workspace/onboard/shopify`,
      payload,
    );
    if (response) {
      dispatch(
        workspaceState([
          { key: "onboardShopify.loading", value: false },
          { key: "onboardShopify.data", value: response?.data?.data },
        ]),
      );
      toast.success("Shopify Workspace Created successfully!");
      // Also update workspace list
      dispatch(getWorkspaceListAPI());
    }
    return response;
  } catch (error) {
    dispatch(workspaceState([{ key: "onboardShopify.loading", value: false }]));
    toast.error(
      error?.response?.data?.message || "Failed to create shopify workspace",
    );
    throw error;
  }
};
// GET workspace detail
export const workspaceDetailApi = () => async (dispatch) => {
  try {
    dispatch(workspaceState([{ key: "workspaceDetail.loading", value: true }]));
    const response = await axiosApi.get(`v2/workspace/detail`);
    if (response) {
      dispatch(
        workspaceState([
          { key: "workspaceDetail.loading", value: false },
          { key: "workspaceDetail.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      workspaceState([{ key: "workspaceDetail.loading", value: false }]),
    );
    console.error(
      error?.response?.data?.message || "Failed to fetch workspace details",
    );
  }
};

// DELETE workspace
export const deleteWorkspace = (workspaceId) => async (dispatch) => {
  try {
    dispatch(workspaceState([{ key: "deleteWorkspace.loading", value: true }]));
    const response = await axiosApi.delete(`v2/workspace/${workspaceId}`);
    if (response) {
      dispatch(
        workspaceState([
          { key: "deleteWorkspace.loading", value: false },
          { key: "deleteWorkspace.data", value: response?.data?.data },
        ]),
      );
      toast.success("Workspace deleted successfully!");
    }
    return response;
  } catch (error) {
    dispatch(
      workspaceState([{ key: "deleteWorkspace.loading", value: false }]),
    );
    toast.error(error?.response?.data?.message || "Failed to delete workspace");
  }
};

const workspaceSlice = createSlice({
  name: "workspace",
  initialState: initialState,
  reducers: {
    workspaceState: (state, { payload }) => {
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

export const { workspaceState } = workspaceSlice.actions;

const { reducer } = workspaceSlice;

export default reducer;
