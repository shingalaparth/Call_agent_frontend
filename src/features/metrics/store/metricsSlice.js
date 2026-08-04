import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  numberOfCallsData: { loading: false, data: null, error: null },
  totalCallMinutesData: { loading: false, data: null, error: null },
  averageCallDurationData: { loading: false, data: null, error: null },
  totalSpentData: { loading: false, data: null, error: null },
  averageCostPerCallData: { loading: false, data: null, error: null },
  hourlySuccessData: { loading: false, data: null, error: null },
  dayOfWeekSuccessData: { loading: false, data: null, error: null },
  callsByStatusData: { loading: false, data: null, error: null },
  campaignsByStatusData: { loading: false, data: null, error: null },
};

// GET number of calls for dashboard
export const fetchNumberOfCallsData = () => async (dispatch) => {
  try {
    dispatch(setLoading({ metric: "numberOfCallsData", loading: true }));
    const response = await axiosApi.get("v1/admin/dashboard/number-of-calls");
    if (response) {
      const transformedData = response.data.data.map((item) => ({
        date: item.date,
        calls: item.count,
      }));
      dispatch(setData({ metric: "numberOfCallsData", data: transformedData }));
    }
    return response;
  } catch (error) {
    const errorMessage = error?.response?.data?.message || "Failed to fetch number of calls data";
    dispatch(setError({ metric: "numberOfCallsData", error: errorMessage }));
    console.error(errorMessage);
  }
};

// GET total call minutes for dashboard
export const fetchTotalCallMinutesData = () => async (dispatch) => {
  try {
    dispatch(setLoading({ metric: "totalCallMinutesData", loading: true }));
    const response = await axiosApi.get("v1/admin/dashboard/total-call-minutes");
    if (response) {
      const transformedData = response.data.data.map((item) => ({
        date: item.date,
        minutes: item.totalMinutes,
      }));
      dispatch(setData({ metric: "totalCallMinutesData", data: transformedData }));
    }
    return response;
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message || "Failed to fetch total call minutes data";
    dispatch(setError({ metric: "totalCallMinutesData", error: errorMessage }));
    console.error(errorMessage);
  }
};

// GET average call duration by assistant for dashboard
export const fetchAverageCallDurationData = () => async (dispatch) => {
  try {
    dispatch(setLoading({ metric: "averageCallDurationData", loading: true }));
    const response = await axiosApi.get("v1/admin/dashboard/assistant-average-call-duration");
    if (response) {
      const transformedData = response.data.data.flatMap((assistant) =>
        assistant.dailyAverages.map((day) => ({
          date: day.date,
          [assistant.name]: day.averageMinutes,
        })),
      );

      // Group by date and merge assistant data
      const groupedData = transformedData.reduce((acc, curr) => {
        const existingEntry = acc.find((item) => item.date === curr.date);
        if (existingEntry) {
          Object.assign(existingEntry, curr);
        } else {
          acc.push(curr);
        }
        return acc;
      }, []);

      dispatch(setData({ metric: "averageCallDurationData", data: groupedData }));
    }
    return response;
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message || "Failed to fetch average call duration data";
    dispatch(setError({ metric: "averageCallDurationData", error: errorMessage }));
    console.error(errorMessage);
  }
};

// GET hourly success analysis for dashboard
export const fetchHourlySuccessData = () => async (dispatch) => {
  try {
    dispatch(setLoading({ metric: "hourlySuccessData", loading: true }));
    const response = await axiosApi.get("v1/admin/dashboard/hourly-success-analysis");
    if (response) {
      const transformedData = response.data.data.map((item) => ({
        hour: `${item.hour}:00`,
        successCount: item.successCount,
        totalCalls: item.totalCalls,
      }));
      dispatch(setData({ metric: "hourlySuccessData", data: transformedData }));
    }
    return response;
  } catch (error) {
    const errorMessage = error?.response?.data?.message || "Failed to fetch hourly success data";
    dispatch(setError({ metric: "hourlySuccessData", error: errorMessage }));
    console.error(errorMessage);
  }
};

// GET day of week success analysis for dashboard
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const fetchDayOfWeekSuccessData = () => async (dispatch) => {
  try {
    dispatch(setLoading({ metric: "dayOfWeekSuccessData", loading: true }));
    const response = await axiosApi.get("v1/admin/dashboard/day-of-week-success-analysis");
    if (response) {
      const transformedData = response.data.data.map((item) => ({
        day: DAY_NAMES[item.day - 1],
        successCount: item.successCount,
        totalCalls: item.totalCalls,
      }));
      dispatch(setData({ metric: "dayOfWeekSuccessData", data: transformedData }));
    }
    return response;
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message || "Failed to fetch day of week success data";
    dispatch(setError({ metric: "dayOfWeekSuccessData", error: errorMessage }));
    console.error(errorMessage);
  }
};

// GET calls-by-status breakdown for admin dashboard
// Raw response shape is preserved; card/chart components group statuses themselves
// using CALL_STATUS_CARDS so subtitle breakdowns (e.g. "1603 busy · 860 no answer") stay intact.
export const fetchCallsByStatusData =
  ({ startDate, endDate } = {}) =>
  async (dispatch) => {
    try {
      dispatch(setLoading({ metric: "callsByStatusData", loading: true }));
      const params = new URLSearchParams();
      if (startDate) params.append("startDate", startDate);
      if (endDate) params.append("endDate", endDate);
      const qs = params.toString();
      const response = await axiosApi.get(
        `v1/admin/dashboard/calls-by-status${qs ? `?${qs}` : ""}`,
      );
      if (response) {
        dispatch(
          setData({ metric: "callsByStatusData", data: response.data.data }),
        );
      }
      return response;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Failed to fetch calls by status";
      dispatch(setError({ metric: "callsByStatusData", error: errorMessage }));
      console.error(errorMessage);
    }
  };

// GET admin-global campaign counts grouped by status and stopReason.
export const fetchCampaignsByStatusData = () => async (dispatch) => {
  try {
    dispatch(setLoading({ metric: "campaignsByStatusData", loading: true }));
    const response = await axiosApi.get("v1/admin/dashboard/campaigns-by-status");
    if (response) {
      dispatch(
        setData({ metric: "campaignsByStatusData", data: response.data.data }),
      );
    }
    return response;
  } catch (error) {
    const errorMessage =
      error?.response?.data?.message || "Failed to fetch campaigns by status";
    dispatch(setError({ metric: "campaignsByStatusData", error: errorMessage }));
    console.error(errorMessage);
  }
};

const metricsSlice = createSlice({
  name: "metrics",
  initialState,
  reducers: {
    setLoading: (state, { payload: { metric, loading } }) => {
      if (state[metric]) {
        state[metric].loading = loading;
        if (loading) {
          state[metric].error = null; // Clear error when starting new request
        }
      }
    },
    setData: (state, { payload: { metric, data } }) => {
      if (state[metric]) {
        state[metric].data = data;
        state[metric].loading = false;
        state[metric].error = null;
      }
    },
    setError: (state, { payload: { metric, error } }) => {
      if (state[metric]) {
        state[metric].error = error;
        state[metric].loading = false;
      }
    },
    clearData: (state, { payload: { metric } }) => {
      if (state[metric]) {
        state[metric].data = null;
        state[metric].error = null;
        state[metric].loading = false;
      }
    },
    clearAllData: (state) => {
      Object.keys(state).forEach((metric) => {
        state[metric].data = null;
        state[metric].error = null;
        state[metric].loading = false;
      });
    },
  },
});

export const { setLoading, setData, setError, clearData, clearAllData } = metricsSlice.actions;

export default metricsSlice.reducer;
