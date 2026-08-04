import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const getTodayIST = () => {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
};

const initialState = {
  campaignSchedule: { loading: false, data: null },
  callStatsData: { loading: false, data: null },
};

export const fetchCampaignSchedule =
  ({ date, status } = {}) =>
  async (dispatch) => {
    try {
      dispatch(adminState([{ key: "campaignSchedule.loading", value: true }]));

      const query = new URLSearchParams({ date: date || getTodayIST() });
      if (status) query.append("status", status);

      const response = await axiosApi.get(
        `v1/admin/campaign/schedule?${query}`,
      );

      if (response) {
        dispatch(
          adminState([
            { key: "campaignSchedule.loading", value: false },
            { key: "campaignSchedule.data", value: response?.data?.data },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(adminState([{ key: "campaignSchedule.loading", value: false }]));
      console.error(
        error?.response?.data?.message || "Failed to fetch campaign schedule",
      );
    }
  };

export const fetchCallStatsData = (payload) => async (dispatch) => {
  try {
    dispatch(adminState([{ key: "callStatsData.loading", value: true }]));

    const response = await axiosApi.post(
      "v1/admin/dashboard/call-stats",
      payload,
    );

    dispatch(
      adminState([
        { key: "callStatsData.loading", value: false },
        { key: "callStatsData.data", value: response.data.data },
      ]),
    );
  } catch {
    dispatch(adminState([{ key: "callStatsData.loading", value: false }]));
  }
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    adminState: (state, { payload }) => {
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

export const { adminState } = adminSlice.actions;

export default adminSlice.reducer;
