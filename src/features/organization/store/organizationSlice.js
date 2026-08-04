import toast from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import { axiosApi } from "@/shared/utils/axios";

const initialState = {
  organizationList: { loading: false, data: null },
  createOrganization: { loading: false },
  organizationCredits: { loading: false, data: null },
  organizationDetail: { loading: false, data: null },
  organizationTheme: { loading: false },
  archiveOrgOrWorkspace: { loading: false, data: null },
  unarchiveOrgOrWorkspace: { loading: false, data: null },
};

// GET organization list api
export const getOrganizationListAPI = () => async (dispatch) => {
  try {
    dispatch(
      organizationState([{ key: "organizationList.loading", value: true }]),
    );
    const response = await axiosApi.get(`v1/admin/organization`);
    if (response) {
      dispatch(
        organizationState([
          { key: "organizationList.loading", value: false },
          { key: "organizationList.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      organizationState([{ key: "organizationList.loading", value: false }]),
    );
    console.error(error?.response?.data?.message);
  }
};

// GET organization detail api
export const getOrganizationDetailAPI = () => async (dispatch) => {
  try {
    dispatch(
      organizationState([{ key: "organizationDetail.loading", value: true }]),
    );
    const response = await axiosApi.get(`v1/admin/organization/details`);
    if (response) {
      dispatch(
        organizationState([
          { key: "organizationDetail.loading", value: false },
          { key: "organizationDetail.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      organizationState([{ key: "organizationDetail.loading", value: false }]),
    );
    console.error(error?.response?.data?.message);
  }
};

// POST organization API
export const createOrganizationAPI = (payload) => async (dispatch) => {
  try {
    dispatch(
      organizationState([{ key: "createOrganization.loading", value: true }]),
    );
    const response = await axiosApi.post(`v1/admin/organization`, payload);
    if (response) {
      dispatch(
        organizationState([
          { key: "createOrganization.loading", value: false },
        ]),
      );
      toast.success(response?.data?.message);
    }
    return response;
  } catch (error) {
    dispatch(
      organizationState([{ key: "createOrganization.loading", value: false }]),
    );
    console.error(error?.response?.data?.message);
    toast.error(error?.response?.data?.message);
  }
};

// POST buy organization credits
export const buyOrganizationCreditsApi = (creditId) => async (dispatch) => {
  try {
    dispatch(
      organizationState([{ key: "organizationCredits.loading", value: true }]),
    );
    const response = await axiosApi.post(
      `v1/admin/payment/organization/purchase-credit/${creditId}`,
    );
    if (response) {
      dispatch(
        organizationState([
          { key: "organizationCredits.loading", value: false },
          { key: "organizationCredits.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      organizationState([{ key: "organizationCredits.loading", value: false }]),
    );
    toast.error(
      error?.response?.data?.message || "Purchase failed. Please try again.",
    );
  }
};

//organization or workspace Archive API
export const archiveOrgOrWorkspaceApi = (payload) => async (dispatch) => {
  try {
    dispatch(
      organizationState([
        { key: "archiveOrgOrWorkspace.loading", value: true },
      ]),
    );
    const response = await axiosApi.post(
      `/v1/admin/organization/archive`,
      payload,
    );
    if (response) {
      dispatch(
        organizationState([
          { key: "archiveOrgOrWorkspace.loading", value: false },
        ]),
      );
      toast.success(response?.data?.message);
    }
    return response;
  } catch (error) {
    dispatch(
      organizationState([
        { key: "archiveOrgOrWorkspace.loading", value: false },
      ]),
    );
    console.error(error?.response?.data?.message);
    toast.error(error?.response?.data?.message);
  }
};

//organization or workspace Unarchive API
export const unarchiveOrgOrWorkspaceApi = (payload) => async (dispatch) => {
  try {
    dispatch(
      organizationState([
        { key: "unarchiveOrgOrWorkspace.loading", value: true },
      ]),
    );
    const response = await axiosApi.post(
      `/v1/admin/organization/unarchive`,
      payload,
    );
    if (response) {
      dispatch(
        organizationState([
          { key: "unarchiveOrgOrWorkspace.loading", value: false },
        ]),
      );
      toast.success(response?.data?.message);
    }
    return response;
  } catch (error) {
    dispatch(
      organizationState([
        { key: "unarchiveOrgOrWorkspace.loading", value: false },
      ]),
    );
    console.error(error?.response?.data?.message);
    toast.error(error?.response?.data?.message);
  }
};

const organizationSlice = createSlice({
  name: "organization",
  initialState: initialState,
  reducers: {
    organizationState: (state, { payload }) => {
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

export const { organizationState } = organizationSlice.actions;

const { reducer } = organizationSlice;

export default reducer;
