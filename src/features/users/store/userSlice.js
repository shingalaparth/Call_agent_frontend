import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";
import { axiosApi } from "@/shared/utils/axios";

const initialState = {
  profileDetails: { loading: false, data: null },
  list: { loading: false, data: [] },
  tools: { loading: false, data: null },
  invite: { loading: false, data: null },
  workspaceCredits: { loading: false, data: null },
  delete: { loading: false },
};

// GET workspace members list
export const getUsers = () => async (dispatch) => {
  try {
    dispatch(userState([{ key: "list.loading", value: true }]));
    const response = await axiosApi.get(`v1/admin/organization/members`);
    if (response) {
      dispatch(
        userState([
          { key: "list.loading", value: false },
          { key: "list.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(userState([{ key: "list.loading", value: false }]));
    console.error(
      error?.response?.data?.message || "Failed to fetch invited users",
    );
  }
};

// DELETE invited user
export const deleteInvitedUserAPI = (userId) => async (dispatch) => {
  try {
    dispatch(userState([{ key: "delete.loading", value: true }]));
    const response = await axiosApi.delete(
      `v1/admin/organization/remove-invitation/${userId}`,
    );
    if (response) {
      dispatch(userState([{ key: "delete.loading", value: false }]));
      toast.success(response?.data?.message);
    }
    return response;
  } catch (error) {
    dispatch(userState([{ key: "delete.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to delete user");
  }
};

// POST invite user
export const inviteUser = (payload) => async (dispatch) => {
  try {
    dispatch(userState([{ key: "invite.loading", value: true }]));
    const response = await axiosApi.post(
      `v1/admin/organization/invite`,
      payload,
    );
    if (response) {
      dispatch(
        userState([
          { key: "invite.loading", value: false },
          { key: "invite.data", value: response?.data?.data },
        ]),
      );
      toast.success(response?.data?.message);
    }
    return response;
  } catch (error) {
    dispatch(userState([{ key: "invite.loading", value: false }]));
    toast.error(error?.response?.data?.message);
  }
};

// GET profile details api
export const getProfileDetailsApi = () => async (dispatch) => {
  try {
    dispatch(userState([{ key: "profileDetails.loading", value: true }]));
    const response = await axiosApi.get(`v1/auth/get-profile`);
    if (response) {
      dispatch(
        userState([
          { key: "profileDetails.loading", value: false },
          { key: "profileDetails.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(userState([{ key: "profileDetails.loading", value: false }]));
    const message =
      error?.response?.data?.message || "Failed to fetch Profile details";

    console.error(message);
    toast.error(message);

    return {
      data: {
        error: true,
        status_code: error?.response?.status,
        data: null,
        message:
          error?.response?.data?.message || "Failed to fetch Profile details",
      },
    };
  }
};

// GET all tools
export const fetchTools = () => async (dispatch) => {
  try {
    dispatch(userState([{ key: "tools.loading", value: true }]));
    const response = await axiosApi.get(`v1/admin/tool`);
    if (response) {
      dispatch(
        userState([
          { key: "tools.loading", value: false },
          { key: "tools.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(userState([{ key: "tools.loading", value: false }]));
    console.error(error?.response?.data?.message);
  }
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    userState: (state, { payload }) => {
      const applyValue = (current, value) =>
        typeof value === "function" ? value(current) : value;

      if (Array.isArray(payload)) {
        for (const { key, value } of payload) {
          const currentValue = _.get(state, key);
          _.set(state, key, applyValue(currentValue, value));
        }
      } else {
        const currentValue = _.get(state, payload.key);
        _.set(state, payload.key, applyValue(currentValue, payload.value));
      }
    },
  },
});

export const { userState } = userSlice.actions;

const { reducer } = userSlice;

export default reducer;
