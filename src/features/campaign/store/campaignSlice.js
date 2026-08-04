import { CSV_ERROR_MESSAGES } from "@/constants/csv";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/constants/pagination";
import { buildCallHistoryPayload } from "@/features/callLogs/utils/callLogsHelpers";
import { CALL_HISTORY_STATUS } from "@/features/callLogs/utils/constants";
import { axiosApi } from "@/shared/utils/axios";
import toast from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const initialState = {
  createCampaign: { loading: false, data: null },
  campaignData: { loading: false, data: null, pagination: null },
  campaignList: { loading: false, data: null },
  addPhoneNumbers: { loading: false, data: null },
  requiredAdditionalFields: { loading: false, data: null },
  deleteCampaign: { loading: false },
  callLogsData: { loading: false, data: null },
  orgCallLogsData: { loading: false, data: null, pagination: null },
  failedCallLogsData: { loading: false, data: null },
  completedCallLogsData: { loading: false, data: null, pagination: null },
  campaignDetailData: { loading: false, data: null },
  campaignStatus: { loading: false, data: null },
  updateCampaign: { loading: false, data: null },
  campaignContactsData: { loading: false, data: null },
  abortContact: { loading: false },
  callFilters: {
    loading: false,
    error: null,
    endedReasons: [],
    structureData: [],
  },
  missingRows: [],
  publicHistory: { loading: false, data: null },
  campaignHistory: { loading: false, data: null },
};

// GET Campaign list
export const fetchCampaign =
  ({ assistant, page = DEFAULT_PAGE, limit = DEFAULT_PAGE_SIZE, search }) =>
  async (dispatch) => {
    try {
      dispatch(campaignState([{ key: "campaignData.loading", value: true }]));

      const query = new URLSearchParams({
        page,
        limit,
      });
      if (assistant) {
        query.append("assistant_id", assistant);
      }
      if (search) {
        query.append("search", search);
      }

      const queryString = query.toString();
      const url = `v1/admin/campaign?${queryString}`;

      const response = await axiosApi.get(url);
      if (response) {
        const data = response?.data?.data;

        dispatch(
          campaignState([
            { key: "campaignData.loading", value: false },
            { key: "campaignData.data", value: data },
            {
              key: "campaignData.pagination",
              value: {
                totalPages: data?.totalPages || 1,
                totalItems: data?.totalResults || 0,
                currentPage: data?.page || page,
                limit: data?.limit || limit,
              },
            },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(campaignState([{ key: "campaignData.loading", value: false }]));
      console.error(
        error?.response?.data?.message || "Failed to fetch campaign",
      );
    }
  };

//get campaign list api
export const getCampaignListApi = () => async (dispatch) => {
  try {
    dispatch(campaignState([{ key: "campaignList.loading", value: true }]));

    const response = await axiosApi.get(`v1/admin/campaign/selection`);
    if (response) {
      dispatch(
        campaignState([
          { key: "campaignList.loading", value: false },
          { key: "campaignList.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(campaignState([{ key: "campaignList.loading", value: false }]));
    toast.error(
      error?.response?.data?.message || "Failed to fetch campaign list",
    );
  }
};

//add phone number to the other campaigns
export const addPhoneNumbersToCampaign = (payload) => async (dispatch) => {
  try {
    dispatch(campaignState([{ key: "addPhoneNumbers.loading", value: true }]));

    const response = await axiosApi.post(
      `v1/admin/campaign/add-phone-numbers`,
      payload,
    );
    if (response) {
      dispatch(
        campaignState([
          { key: "addPhoneNumbers.loading", value: false },
          { key: "addPhoneNumbers.data", value: response?.data?.data },
        ]),
      );
      toast.success(`${response?.data?.message}`);
      return response;
    }
  } catch (error) {
    dispatch(campaignState([{ key: "addPhoneNumbers.loading", value: false }]));
    toast.error(
      error?.response?.data?.message || "Failed add phone numbers to campaign",
    );
  }
};

// POST Create campaign
export const createCampaignApi = (payload) => async (dispatch) => {
  try {
    dispatch(campaignState([{ key: "createCampaign.loading", value: true }]));
    const response = await axiosApi.post(`v1/admin/campaign`, payload);
    if (response) {
      dispatch(
        campaignState([
          { key: "createCampaign.loading", value: false },
          { key: "createCampaign.data", value: response?.data?.data },
        ]),
      );
      toast.success(`${response?.data?.message}`);
    }
    return response;
  } catch (error) {
    dispatch(campaignState([{ key: "createCampaign.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to create campaign");
  }
};

// PUT Update campaign
export const updateCampaign =
  ({ campaignId, payload }) =>
  async (dispatch) => {
    try {
      dispatch(campaignState([{ key: "updateCampaign.loading", value: true }]));
      const response = await axiosApi.put(
        `v1/admin/campaign/${campaignId}`,
        payload,
      );
      if (response) {
        dispatch(
          campaignState([
            { key: "updateCampaign.loading", value: false },
            { key: "updateCampaign.data", value: response?.data?.data },
          ]),
        );
        toast.success(
          response?.data?.message || "Campaign updated successfully!",
        );
      }
      return response;
    } catch (error) {
      dispatch(
        campaignState([{ key: "updateCampaign.loading", value: false }]),
      );
      toast.error(
        error?.response?.data?.message || "Failed to update campaign",
      );
    }
  };

// GET Required addtional fields
export const fetchAdditonalFields = (assistantId) => async (dispatch) => {
  try {
    dispatch(
      campaignState([{ key: "requiredAdditionalFields.loading", value: true }]),
    );
    const response = await axiosApi.get(
      `v1/admin/assistant/config/${assistantId}`,
    );
    if (response) {
      dispatch(
        campaignState([
          { key: "requiredAdditionalFields.loading", value: false },
          { key: "requiredAdditionalFields.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      campaignState([
        { key: "requiredAdditionalFields.loading", value: false },
      ]),
    );
    console.error(error?.response?.data?.message || "Failed to fetch variant");
  }
};

// DELETE Delete campaign
export const deleteCampaignAPI = (campaign_id) => async (dispatch) => {
  try {
    dispatch(campaignState([{ key: "deleteCampaign.loading", value: true }]));
    const response = await axiosApi.delete(`v1/admin/campaign/${campaign_id}`);
    if (response) {
      dispatch(
        campaignState([{ key: "deleteCampaign.loading", value: false }]),
      );
      toast.success(
        response?.data?.message || "Campaign deleted successfully!",
      );
    }
    return response;
  } catch (error) {
    dispatch(campaignState([{ key: "deleteCampaign.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to delete campaign");
  }
};

// GET Campaign detail
export const fetchCampaignDetail = (campaign_id) => async (dispatch) => {
  try {
    dispatch(
      campaignState([{ key: "campaignDetailData.loading", value: true }]),
    );
    const response = await axiosApi.get(`v1/admin/campaign/${campaign_id}`);
    if (response) {
      dispatch(
        campaignState([
          { key: "campaignDetailData.loading", value: false },
          { key: "campaignDetailData.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      campaignState([{ key: "campaignDetailData.loading", value: false }]),
    );
    console.error(
      error?.response?.data?.message || "Failed to fetch campaign detail",
    );
  }
};

// PUT Campaign status change
export const campaignStatusChange = (campaign_id) => async (dispatch) => {
  try {
    dispatch(campaignState([{ key: "campaignStatus.loading", value: true }]));
    const response = await axiosApi.put(
      `v1/admin/campaign/status-update/${campaign_id}`,
    );
    if (response) {
      dispatch(
        campaignState([
          { key: "campaignStatus.loading", value: false },
          { key: "campaignStatus.data", value: response?.data?.data },
        ]),
      );
    }
    toast.success("Campaign status change successfully!");

    return response;
  } catch (error) {
    dispatch(campaignState([{ key: "campaignStatus.loading", value: false }]));
    console.error(
      error?.response?.data?.message || "Failed to change campaign status",
    );
  }
};

// POST Call logs
export const fetchCallLogs =
  (params = {}) =>
  async (dispatch) => {
    try {
      dispatch(campaignState([{ key: "callLogsData.loading", value: true }]));

      const payload = {
        ...buildCallHistoryPayload(params, DEFAULT_PAGE, DEFAULT_PAGE_SIZE),
        ended_reason: params.endedReason,
        assistant_id: params.assistant,
        campaign_id: params.campaign_id,
        structure_data: params.structure_data,
      };

      const response = await axiosApi.post("v1/admin/call-history", payload);

      if (response) {
        dispatch(
          campaignState([
            { key: "callLogsData.loading", value: false },
            { key: "callLogsData.data", value: response?.data?.data },
            {
              key: "callLogsData.pagination",
              value: {
                totalPages: response?.data?.data?.totalPages || 1,
                totalItems: response?.data?.data?.totalResults || 0,
                currentPage: response?.data?.data?.page || 1,
                limit: response?.data?.data?.limit || 10,
              },
            },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(campaignState([{ key: "callLogsData.loading", value: false }]));
      console.error(
        error?.response?.data?.message || "Failed to fetch call logs",
      );
      throw error;
    }
  };

// POST Org call logs
export const fetchOrgCallLogs =
  (params = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        campaignState([{ key: "orgCallLogsData.loading", value: true }]),
      );

      const payload = buildCallHistoryPayload(
        params,
        DEFAULT_PAGE,
        DEFAULT_PAGE_SIZE,
      );

      const response = await axiosApi.post(
        "v1/admin/call-history/organization-stats",
        payload,
      );

      if (response) {
        dispatch(
          campaignState([
            { key: "orgCallLogsData.loading", value: false },
            { key: "orgCallLogsData.data", value: response?.data?.data },
            {
              key: "orgCallLogsData.pagination",
              value: {
                totalPages: response?.data?.data?.totalPages || 1,
                totalItems: response?.data?.data?.totalResults || 0,
                currentPage: response?.data?.data?.page || 1,
                limit: response?.data?.data?.limit || 10,
              },
            },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(
        campaignState([{ key: "orgCallLogsData.loading", value: false }]),
      );
      console.error(
        error?.response?.data?.message || "Failed to fetch org call logs",
      );
      throw error;
    }
  };

// GET individual call log detail by ID
export const reprocessCallHistory = (callLogId, workspaceId) => async () => {
  try {
    const config = workspaceId ? { headers: { workspace: workspaceId } } : {};
    const response = await axiosApi.post(
      `v1/admin/call-history/${callLogId}/reprocess`,
      undefined,
      config,
    );
    toast.success(
      response?.data?.message || "Reprocess initiated successfully",
    );
    return response?.data?.data;
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Failed to reprocess call history",
    );
    throw error;
  }
};

export const fetchCallLogDetail = (callLogId, workspaceId) => async () => {
  try {
    const config = workspaceId ? { headers: { workspace: workspaceId } } : {};
    const response = await axiosApi.get(
      `v1/admin/call-history/${callLogId}`,
      config,
    );
    return response?.data?.data;
  } catch (error) {
    console.error(
      error?.response?.data?.message || "Failed to fetch call log detail",
    );
    toast.error(
      error?.response?.data?.message || "Failed to fetch call log detail",
    );
    throw error;
  }
};

//completed call logs
export const fetchCompletedLogs =
  (params = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        campaignState([{ key: "completedCallLogsData.loading", value: true }]),
      );

      const payload = {
        ...buildCallHistoryPayload(params, DEFAULT_PAGE, DEFAULT_PAGE_SIZE),
        campaign_id: params.campaign_id,
        status: [
          CALL_HISTORY_STATUS.completed,
          CALL_HISTORY_STATUS.timeout,
          CALL_HISTORY_STATUS.ended,
        ],
        ended_reason: params.endedReason,
        structure_data: params.structure_data,
      };
      const response = await axiosApi.post("v1/admin/call-history", payload);

      const data = response?.data?.data;
      dispatch(
        campaignState([
          { key: "completedCallLogsData.data", value: data },
          { key: "completedCallLogsData.loading", value: false },
          {
            key: "completedCallLogsData.pagination",
            value: {
              totalPages: data?.totalPages || 1,
              totalItems: data?.totalResults || 0,
              currentPage: data?.page || params.page || DEFAULT_PAGE,
              limit: data?.limit || params.limit || DEFAULT_PAGE_SIZE,
            },
          },
        ]),
      );

      return response;
    } catch (err) {
      dispatch(
        campaignState([{ key: "completedCallLogsData.loading", value: false }]),
      );
      console.error(
        err?.response?.data?.message || "Failed to fetch completed logs",
      );
      throw err;
    }
  };

//Export call logs
export const exportCallLogsCSV =
  (params = {}) =>
  async () => {
    try {
      const payload = {
        filters: {
          campaign_id: params.campaign_id,
          start_date: params.startDate,
          end_date: params.endDate,
          start_duration: params.start_duration,
          end_duration: params.end_duration,
          status: Array.isArray(params.status)
            ? params.status
            : params.status
            ? [params.status]
            : [],
          ended_reason: params.endedReason,
          assistant_id: params.assistant,
          structure_data: params.structure_data,
          success_evaluation: params.success_evaluation,
          call_direction: params.call_direction,
          search: params.search || undefined,
        },
      };

      const response = await axiosApi.post(
        "v1/admin/call-history/export",
        payload,
      );

      if (response && response.data) {
        toast.success(
          response?.data?.message ||
            `Csv Send to your registered email successfully!`,
        );
      }
      return response;
    } catch (error) {
      console.error(
        error?.response?.data?.message || CSV_ERROR_MESSAGES.EXPORT_FAILED,
      );
      throw error;
    }
  };

// Export org call logs CSV
export const exportOrgCallLogsCSV =
  (params = {}) =>
  async () => {
    try {
      const payload = {
        filters: {
          start_date: params.startDate,
          end_date: params.endDate,
          start_duration: params.start_duration,
          end_duration: params.end_duration,
          status: Array.isArray(params.status)
            ? params.status
            : params.status
            ? [params.status]
            : [],
          success_evaluation: params.success_evaluation,
          call_direction: params.call_direction,
          search: params.search || undefined,
        },
      };

      const response = await axiosApi.post(
        "v1/admin/call-history/organization/export",
        payload,
      );

      if (response && response.data) {
        toast.success(
          response?.data?.message || `CSV sent to your registered email successfully!`,
        );
      }
      return response;
    } catch (error) {
      console.error(
        error?.response?.data?.message || CSV_ERROR_MESSAGES.EXPORT_FAILED,
      );
      throw error;
    }
  };

// Consolidated campaign contact list API
export const campaignContactsApi =
  ({
    campaign_id,
    page = DEFAULT_PAGE,
    limit = DEFAULT_PAGE_SIZE,
    status,
    search,
    sort,
  }) =>
  async (dispatch) => {
    try {
      const query = new URLSearchParams({ page, limit });
      if (status) query.append("status", status);
      if (search) query.append("search", search);
      if (sort) query.append("sort", sort);
      dispatch(
        campaignState([
          { key: "campaignContactsData.loading", value: true },
          { key: "campaignContactsData.data", value: null },
        ]),
      );
      const response = await axiosApi.get(
        `v1/admin/campaign/contacts/${campaign_id}?${query}`,
      );
      if (response) {
        dispatch(
          campaignState([
            { key: "campaignContactsData.loading", value: false },
            { key: "campaignContactsData.data", value: response?.data?.data },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(
        campaignState([{ key: "campaignContactsData.loading", value: false }]),
      );
      console.error(
        error?.response?.data?.message || "Failed to fetch campaign contacts",
      );
    }
  };

// POST Abort a pending campaign contact so it won't be dialed
export const abortPendingContact =
  ({ contact_id }) =>
  async (dispatch) => {
    try {
      dispatch(campaignState([{ key: "abortContact.loading", value: true }]));
      const response = await axiosApi.post("v2/call/abort", {
        callId: contact_id,
      });
      dispatch(campaignState([{ key: "abortContact.loading", value: false }]));
      toast.success(response?.data?.message || "Call aborted successfully");
      return response;
    } catch (error) {
      dispatch(campaignState([{ key: "abortContact.loading", value: false }]));
      toast.error(error?.response?.data?.message || "Failed to abort call");
      throw error;
    }
  };

// GET Call history filters (Ended Reasons + Structure Data)
export const fetchCallHistoryFilters = () => async (dispatch) => {
  try {
    dispatch(
      campaignState([
        { key: "callFilters.loading", value: true },
        { key: "callFilters.error", value: null },
      ]),
    );

    const response = await axiosApi.get(`v1/admin/call-history/filters`);

    if (response) {
      dispatch(
        campaignState([
          {
            key: "callFilters.endedReasons",
            value: response?.data?.data?.callEndedReason || [],
          },
          {
            key: "callFilters.structureData",
            value: response?.data?.data?.structureData || [],
          },
          { key: "callFilters.loading", value: false },
        ]),
      );
    }

    return response;
  } catch (error) {
    dispatch(
      campaignState([
        { key: "callFilters.loading", value: false },
        {
          key: "callFilters.error",
          value: error?.response?.data?.message || "Failed to fetch filters",
        },
      ]),
    );
    console.error(error?.response?.data?.message || "Failed to fetch filters");
  }
};

// GET campaign play/pause history
export const fetchCampaignHistory =
  ({ campaignId }) =>
  async (dispatch) => {
    try {
      dispatch(
        campaignState([{ key: "campaignHistory.loading", value: true }]),
      );
      const response = await axiosApi.get(
        `v1/admin/campaign/${campaignId}/history`,
      );
      if (response) {
        dispatch(
          campaignState([
            { key: "campaignHistory.loading", value: false },
            { key: "campaignHistory.data", value: response.data.data },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(
        campaignState([{ key: "campaignHistory.loading", value: false }]),
      );
      console.error(
        error?.response?.data?.message || "Failed to fetch campaign history",
      );
    }
  };

// GET call history detail by id
export const fetchPublicHistoryDetails = (search) => async (dispatch) => {
  try {
    dispatch(campaignState([{ key: "publicHistory.loading", value: true }]));
    const response = await axiosApi.get(
      `v1/admin/call-history/public${search}`,
    );
    if (response) {
      dispatch(
        campaignState([
          { key: "publicHistory.loading", value: false },
          { key: "publicHistory.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(campaignState([{ key: "publicHistory.loading", value: false }]));
    console.error(
      error?.response?.data?.message || "Failed to fetch public history",
    );
  }
};

const campaignSlice = createSlice({
  name: "campaign",
  initialState: initialState,
  reducers: {
    campaignState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) {
          _.set(state, obj.key, obj.value);
        }
      } else {
        _.set(state, payload.key, payload.value);
      }
    },
    clearCampaignDetail: (state) => {
      state.campaignDetailData = { loading: false, data: null };
    },
    clearCampaignContacts: (state) => {
      state.campaignContactsData = { loading: false, data: null };
    },
    setMissingRows: (state, action) => {
      state.missingRows = Array.isArray(action.payload) ? action.payload : [];
    },
    clearMissingRows: (state) => {
      state.missingRows = [];
    },
  },
});

export const {
  campaignState,
  clearCampaignDetail,
  clearCampaignContacts,
  setMissingRows,
  clearMissingRows,
} = campaignSlice.actions;

const { reducer } = campaignSlice;

export default reducer;
