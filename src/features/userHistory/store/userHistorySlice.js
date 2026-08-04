import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "@/shared/utils/toast";
import { axiosApi } from "@/shared/utils/axios";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/constants/pagination";

const initialState = {
  userHistoryList: { loading: false, data: null, pagination: null },
  userCallHistory: { loading: false, data: null },
};

// GET call history user wise
export const userHistoryListApi =
  ({ page = DEFAULT_PAGE, limit = DEFAULT_PAGE_SIZE, search = "" }) =>
  async (dispatch) => {
    try {
      dispatch(
        userHistoryState([{ key: "userHistoryList.loading", value: true }])
      );

      const queryParams = {
        page,
        limit,
      };

      // Add search parameter only if it's not empty
      if (search && search.trim() !== "") {
        queryParams.search = search.trim();
      }

      const query = new URLSearchParams(queryParams);
      const url = `v1/admin/call-history/user-wise?${query}`;

      const response = await axiosApi.get(url);
      const data = response?.data?.data[0];

      dispatch(
        userHistoryState([
          { key: "userHistoryList.data", value: data },
          { key: "userHistoryList.loading", value: false },
          {
            key: "userHistoryList.pagination",
            value: {
              totalPages: data?.totalPages || 1,
              totalItems: data?.totalResults || 0,
              currentPage: data?.page || page,
              limit: data?.limit || limit,
            },
          },
        ])
      );

      return response;
    } catch (err) {
      dispatch(
        userHistoryState([{ key: "userHistoryList.loading", value: false }])
      );
      toast.error(
        err?.response?.data?.message || "Failed to fetch user history"
      );
      throw err;
    }
  };

//get user call history
export const userCallHistoryApi = (number) => async (dispatch) => {
  try {
    dispatch(
      userHistoryState([{ key: "userCallHistory.loading", value: true }])
    );

    const response = await axiosApi.get(
      `v1/admin/call-history/phone/${number}`
    );
    const data = response?.data?.data;

    dispatch(
      userHistoryState([
        { key: "userCallHistory.data", value: data },
        { key: "userCallHistory.loading", value: false },
      ])
    );

    return response;
  } catch (err) {
    dispatch(
      userHistoryState([{ key: "userCallHistory.loading", value: false }])
    );
    toast.error(
      err?.response?.data?.message ||
        "Failed to fetch call history for this number"
    );
    throw err;
  }
};

const userHistorySlice = createSlice({
  name: "userHistory",
  initialState: initialState,
  reducers: {
    userHistoryState: (state, { payload }) => {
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

export const { userHistoryState } = userHistorySlice.actions;

const { reducer } = userHistorySlice;

export default reducer;
