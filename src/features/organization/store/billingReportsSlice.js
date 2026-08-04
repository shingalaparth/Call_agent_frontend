import { axiosApi } from "@/shared/utils/axios";
import toastHelper from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const initialState = {
  list: {
    loading: false,
    error: null,
    data: {
      results: [],
      page: 1,
      limit: 10,
      totalResults: 0,
      totalPages: 0,
    },
  },
  query: {
    page: 1,
    limit: 10,
    sort: "periodStart:desc",
  },
  downloadingId: null,
};

export const fetchBillingReports =
  ({ page, limit, sort } = {}) =>
  async (dispatch, getState) => {
    const currentQuery = getState().billingReports.query;
    const params = {
      page: page ?? currentQuery.page,
      limit: limit ?? currentQuery.limit,
      sort: sort ?? currentQuery.sort,
    };

    try {
      dispatch(
        billingReportsState([
          { key: "list.loading", value: true },
          { key: "list.error", value: null },
          { key: "query", value: params },
        ]),
      );

      const response = await axiosApi.get("v1/admin/billing-reports", {
        params,
      });

      dispatch(
        billingReportsState([
          { key: "list.loading", value: false },
          { key: "list.data", value: response?.data?.data },
        ]),
      );
      return response;
    } catch (error) {
      const message =
        error?.response?.data?.message || "Failed to fetch billing reports";
      dispatch(
        billingReportsState([
          { key: "list.loading", value: false },
          { key: "list.error", value: message },
        ]),
      );
      toastHelper.error(message);
    }
  };

export const downloadBillingReport = (report) => async (dispatch) => {
  if (!report?._id) return;

  try {
    dispatch(billingReportsState({ key: "downloadingId", value: report._id }));

    const response = await axiosApi.get(
      `v1/admin/billing-reports/${report._id}/download`,
      { responseType: "blob" },
    );

    const blob = new Blob([response.data], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = report.fileName || `billing-report-${report._id}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    toastHelper.success("Download started");
  } catch (error) {
    // Blob responses keep the error body as a Blob — surface it as text.
    let message = "Failed to download billing report";
    const errorData = error?.response?.data;
    if (errorData instanceof Blob) {
      try {
        const text = await errorData.text();
        message = JSON.parse(text)?.message || message;
      } catch {
        // keep default message
      }
    } else if (errorData?.message) {
      message = errorData.message;
    }
    toastHelper.error(message);
  } finally {
    dispatch(billingReportsState({ key: "downloadingId", value: null }));
  }
};

const billingReportsSlice = createSlice({
  name: "billingReports",
  initialState,
  reducers: {
    billingReportsState: (state, { payload }) => {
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

export const { billingReportsState } = billingReportsSlice.actions;

export default billingReportsSlice.reducer;
