import { axiosApi } from "@/shared/utils/axios";
import toast from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const handleError = (error, fallback) => {
  if (error?.response?.status === 502) {
    console.error("[WhatsApp Assistant] 502 error:", error?.response?.data);
    toast.error("Something went wrong. Please try again.");
  } else {
    toast.error(error?.response?.data?.message || fallback);
  }
};

const initialState = {
  whatsappAssistantList: { loading: false, data: null },
  whatsappAssistantDetails: { loading: false, data: null },
  createWhatsappAssistant: { loading: false },
  updateWhatsappAssistant: { loading: false, data: null },
  deactivateWhatsappAssistant: { loading: false },
  whatsappStageList: { loading: false, data: [] },
  whatsappSessions: { loading: false, data: [], totalPages: 0 },
  whatsappChatHistory: { loading: false, data: [] },
  sendWhatsappMessage: { loading: false },
  whatsappTemplates: { loading: false, data: [] },
  whatsappTemplateDetail: { loading: false, data: null },
};

// POST list whatsapp assistants
export const fetchWhatsappAssistantListAPI =
  (payload = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappAssistantList.loading", value: true },
        ]),
      );
      const response = await axiosApi.post(
        `v1/whatsapp-assistants/list`,
        payload,
      );
      if (response) {
        dispatch(
          whatsappAssistantState([
            { key: "whatsappAssistantList.loading", value: false },
            {
              key: "whatsappAssistantList.data",
              value: response?.data?.data,
            },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappAssistantList.loading", value: false },
        ]),
      );
      console.error(
        error?.response?.data?.message || "Failed to fetch whatsapp assistants",
      );
    }
  };

// GET whatsapp assistant details by id
export const fetchWhatsappAssistantDetailsAPI = (id) => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappAssistantDetails.loading", value: true },
      ]),
    );
    const response = await axiosApi.get(`v1/whatsapp-assistants/${id}`);
    if (response) {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappAssistantDetails.loading", value: false },
          {
            key: "whatsappAssistantDetails.data",
            value: response?.data?.data,
          },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappAssistantDetails.loading", value: false },
      ]),
    );
    handleError(error, "Failed to fetch whatsapp assistant details");
    return null;
  }
};

// GET stage flow for an assistant
export const fetchWhatsappStageListAPI = (id) => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappStageList.loading", value: true },
      ]),
    );
    const response = await axiosApi.get(
      `v1/whatsapp-assistants/stage-flow/${id}`,
    );
    const raw = response?.data?.data ?? [];
    const stages = (Array.isArray(raw) ? raw : []).map((item, idx) => ({
      name: typeof item === "string" ? item : String(item),
      colorIndex: idx,
    }));
    dispatch(
      whatsappAssistantState([
        { key: "whatsappStageList.loading", value: false },
        { key: "whatsappStageList.data", value: stages },
      ]),
    );
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappStageList.loading", value: false },
        { key: "whatsappStageList.data", value: [] },
      ]),
    );
    console.error(
      error?.response?.data?.message || "Failed to fetch stage list",
    );
  }
};

// DELETE whatsapp assistant
export const deleteWhatsappAssistantAPI = (id) => async (dispatch) => {
  try {
    const response = await axiosApi.delete(`v1/whatsapp-assistants/${id}`);
    toast.success(response?.data?.message || "Assistant deleted successfully!");
    dispatch(fetchWhatsappAssistantListAPI({ select: { phoneNumber: 1 } }));
    return true;
  } catch (error) {
    handleError(error, "Failed to delete assistant");
    return false;
  }
};

// PATCH toggle active status
export const deactivateWhatsappAssistantAPI = (id) => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "deactivateWhatsappAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.patch(
      `v1/whatsapp-assistants/${id}/manage`,
    );
    if (response) {
      dispatch(
        whatsappAssistantState([
          { key: "deactivateWhatsappAssistant.loading", value: false },
        ]),
      );
      toast.success(
        response?.data?.message || "Assistant status updated successfully!",
      );
      dispatch(fetchWhatsappAssistantListAPI({ select: { phoneNumber: 1 } }));
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "deactivateWhatsappAssistant.loading", value: false },
      ]),
    );
    handleError(error, "Failed to update assistant status");
  }
};

// PUT update whatsapp assistant
export const createWhatsappAssistantAPI = (payload) => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "createWhatsappAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.post(`v1/whatsapp-assistants`, payload);
    dispatch(
      whatsappAssistantState([
        { key: "createWhatsappAssistant.loading", value: false },
      ]),
    );
    toast.success(
      response?.data?.message || "WhatsApp assistant created successfully!",
    );
    return response;
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "createWhatsappAssistant.loading", value: false },
      ]),
    );
    handleError(error, "Failed to create whatsapp assistant");
    throw error;
  }
};

export const updateWhatsappAssistantAPI = (id, payload) => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "updateWhatsappAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.put(
      `v1/whatsapp-assistants/${id}`,
      payload,
    );
    if (response) {
      dispatch(
        whatsappAssistantState([
          { key: "updateWhatsappAssistant.loading", value: false },
          {
            key: "updateWhatsappAssistant.data",
            value: response?.data?.data,
          },
        ]),
      );
      toast.success(
        response?.data?.message || "WhatsApp assistant updated successfully!",
      );
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "updateWhatsappAssistant.loading", value: false },
      ]),
    );
    handleError(error, "Failed to update whatsapp assistant");
  }
};

// GET sessions for an assistant
export const fetchWhatsappSessionsAPI =
  (accountId, { page = 1, search = "", stageFilter = null, limit = 10 } = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappSessions.loading", value: true },
          { key: "whatsappSessions.data", value: [] },
          { key: "whatsappSessions.totalPages", value: 0 },
        ]),
      );
      let url = `v1/whatsapp-sessions/list/${accountId}?page=${page}&limit=${limit}`;
      if (search.trim()) url += `&search=${encodeURIComponent(search.trim())}`;
      if (stageFilter) url += `&stageSearch=${encodeURIComponent(stageFilter)}`;
      const response = await axiosApi.get(url);
      const inner = response?.data?.data;
      if (inner && Array.isArray(inner.results)) {
        const sessions = inner.results.map((item) => ({
          _id: item._id || item.id,
          to_number: item.toNumber || item.to_number,
          created_at: item.createdAt || item.created_at,
          updated_at: item.updatedAt || item.updated_at,
          status: item.status,
          stage: item.currentStage,
        }));
        dispatch(
          whatsappAssistantState([
            { key: "whatsappSessions.loading", value: false },
            { key: "whatsappSessions.data", value: sessions },
            {
              key: "whatsappSessions.totalPages",
              value:
                inner.totalPages ||
                Math.ceil((inner.totalResults || 0) / limit),
            },
          ]),
        );
      } else {
        dispatch(
          whatsappAssistantState([
            { key: "whatsappSessions.loading", value: false },
            { key: "whatsappSessions.data", value: [] },
            { key: "whatsappSessions.totalPages", value: 0 },
          ]),
        );
      }
    } catch (error) {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappSessions.loading", value: false },
          { key: "whatsappSessions.data", value: [] },
          { key: "whatsappSessions.totalPages", value: 0 },
        ]),
      );
      console.error(
        error?.response?.data?.message || "Failed to fetch sessions",
      );
    }
  };

// GET single session details (stage, metadata, etc.)
export const fetchWhatsappSessionDetailsAPI = async (sessionId) => {
  try {
    const res = await axiosApi.get(`v1/whatsapp-sessions/${sessionId}`);
    return res?.data?.data ?? res?.data ?? null;
  } catch {
    return null;
  }
};

// GET chat history for a session
export const fetchWhatsappChatHistoryAPI = (sessionId) => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappChatHistory.loading", value: true },
        { key: "whatsappChatHistory.data", value: [] },
      ]),
    );
    const response = await axiosApi.get(
      `v1/whatsapp-sessions/history/${sessionId}`,
    );
    const messages = response?.data?.data || [];
    const normalized = (Array.isArray(messages) ? messages : []).map((msg) => ({
      _id: msg._id ?? msg.id ?? Date.now(),
      role: msg.role === "user" ? "user" : "bot",
      message: msg.message,
      media: msg.media,
      template: msg.template ?? null,
      created_at: msg.createdAt,
    }));
    dispatch(
      whatsappAssistantState([
        { key: "whatsappChatHistory.loading", value: false },
        { key: "whatsappChatHistory.data", value: normalized },
      ]),
    );
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappChatHistory.loading", value: false },
      ]),
    );
    console.error(
      error?.response?.data?.message || "Failed to fetch chat history",
    );
  }
};

// POST send message to a session
export const sendWhatsappMessageAPI =
  (
    whatsappAssistantId,
    toNumber,
    message,
    mediaBytes = [],
    mediaNames = [],
    template = null,
    sessionId = null,
  ) =>
  async (dispatch, getState) => {
    try {
      dispatch(
        whatsappAssistantState([
          { key: "sendWhatsappMessage.loading", value: true },
        ]),
      );
      await axiosApi.post("v1/whatsapp-messages/assistant/send", {
        whatsappAssistantId,
        toNumber,
        sandbox: false,
        ...(template ? { template } : { message }),
        ...(mediaBytes.length > 0 ? { mediaBytes, mediaNames } : {}),
      });
      dispatch(
        whatsappAssistantState([
          { key: "sendWhatsappMessage.loading", value: false },
        ]),
      );
      if (template) {
        toast.success("Template sent successfully!");
      } else if (mediaBytes.length > 0) {
        if (sessionId) dispatch(fetchWhatsappChatHistoryAPI(sessionId));
      } else {
        const newMessage = {
          _id: Date.now(),
          role: "bot",
          message,
          created_at: new Date().toISOString(),
        };
        const existing =
          getState().whatsappAssistant.whatsappChatHistory.data ?? [];
        dispatch(
          whatsappAssistantState([
            {
              key: "whatsappChatHistory.data",
              value: [...existing, newMessage],
            },
          ]),
        );
      }
      return true;
    } catch (error) {
      dispatch(
        whatsappAssistantState([
          { key: "sendWhatsappMessage.loading", value: false },
        ]),
      );
      const backendMessage = error?.response?.data?.message ?? "";
      if (template && /is not active/i.test(backendMessage)) {
        toast.error(
          "Can't send: the WhatsApp assistant is inactive or archived. Reactivate it from Assistant settings.",
        );
      } else {
        handleError(error, "Failed to send message");
      }
      return false;
    }
  };

// GET WhatsApp templates list
export const fetchWhatsappTemplatesAPI = () => async (dispatch) => {
  try {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappTemplates.loading", value: true },
        { key: "whatsappTemplates.data", value: [] },
      ]),
    );
    const response = await axiosApi.get("v1/whatsapp-templates");
    const list = response?.data?.data ?? [];
    dispatch(
      whatsappAssistantState([
        { key: "whatsappTemplates.loading", value: false },
        {
          key: "whatsappTemplates.data",
          value: Array.isArray(list) ? list : [],
        },
      ]),
    );
  } catch (error) {
    dispatch(
      whatsappAssistantState([
        { key: "whatsappTemplates.loading", value: false },
        { key: "whatsappTemplates.data", value: [] },
      ]),
    );
    console.error(
      error?.response?.data?.message || "Failed to fetch templates",
    );
  }
};

// GET WhatsApp template detail by _id
export const fetchWhatsappTemplateDetailAPI =
  (templateId) => async (dispatch) => {
    try {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappTemplateDetail.loading", value: true },
          { key: "whatsappTemplateDetail.data", value: null },
        ]),
      );
      const response = await axiosApi.get(
        `v1/whatsapp-templates/${templateId}`,
      );
      const inner = response?.data?.data;
      const detail = inner?.template
        ? { ...inner.template, variables: inner.variables ?? {} }
        : null;
      dispatch(
        whatsappAssistantState([
          { key: "whatsappTemplateDetail.loading", value: false },
          { key: "whatsappTemplateDetail.data", value: detail },
        ]),
      );
      return detail;
    } catch (error) {
      dispatch(
        whatsappAssistantState([
          { key: "whatsappTemplateDetail.loading", value: false },
        ]),
      );
      handleError(error, "Failed to fetch template details");
      return null;
    }
  };

export const deleteWhatsappSessionHistoryAPI =
  (sessionId) => async (dispatch) => {
    try {
      const response = await axiosApi.delete(
        `v1/whatsapp-sessions/history/${sessionId}`,
      );
      toast.success(
        response?.data?.message || "Chat history cleared successfully!",
      );
      dispatch(
        whatsappAssistantState([
          { key: "whatsappChatHistory.data", value: [] },
        ]),
      );
      return response;
    } catch (error) {
      handleError(error, "Failed to clear chat history");
      throw error;
    }
  };

const whatsappAssistantSlice = createSlice({
  name: "whatsappAssistant",
  initialState,
  reducers: {
    whatsappAssistantState: (state, { payload }) => {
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

export const { whatsappAssistantState } = whatsappAssistantSlice.actions;

const { reducer } = whatsappAssistantSlice;

export default reducer;
