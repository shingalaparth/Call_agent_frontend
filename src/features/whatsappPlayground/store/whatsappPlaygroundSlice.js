import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";

const initialState = {
  sendMessage: { loading: false },
  deleteSession: { loading: false },
};

const normalizeMessage = (msg, idx) => ({
  _id: msg._id ?? msg.id ?? Date.now() + idx,
  role: msg.role === "user" ? "user" : "bot",
  message: msg.message || msg.text || "",
  media:
    Array.isArray(msg.media) && msg.media.length > 0 ? msg.media : undefined,
  created_at: msg.createdAt,
  status: msg.role === "user" ? "sent" : undefined,
});

export const sendPlaygroundMessageAPI = (payload) => async (dispatch) => {
  try {
    dispatch(
      whatsappPlaygroundState([{ key: "sendMessage.loading", value: true }]),
    );
    const response = await axiosApi.post("v1/meta/sandbox/send", {
      ...payload,
      to_number: "10000000000",
    });
    dispatch(
      whatsappPlaygroundState([{ key: "sendMessage.loading", value: false }]),
    );
    const mediaFailures = response?.data?.data?.mediaFailures;
    if (Array.isArray(mediaFailures) && mediaFailures.length > 0) {
      const decodeCount = mediaFailures.filter(
        (f) => f.reason === "decode_error",
      ).length;
      const unknownCount = mediaFailures.filter(
        (f) => f.reason === "unknown_type",
      ).length;
      const parts = [];
      if (decodeCount > 0)
        parts.push(`${decodeCount} decode error${decodeCount > 1 ? "s" : ""}`);
      if (unknownCount > 0)
        parts.push(
          `${unknownCount} unknown format${unknownCount > 1 ? "s" : ""}`,
        );
      const detail = parts.length > 0 ? ` (${parts.join(", ")})` : "";
      toast.error(
        `Skipped ${mediaFailures.length} media item${mediaFailures.length > 1 ? "s" : ""}${detail}`,
      );
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappPlaygroundState([{ key: "sendMessage.loading", value: false }]),
    );
    toast.error(error?.response?.data?.message || "Failed to send message");
    throw error;
  }
};

export const deletePlaygroundSessionAPI = (sessionId) => async (dispatch) => {
  try {
    dispatch(
      whatsappPlaygroundState([{ key: "deleteSession.loading", value: true }]),
    );
    const response = await axiosApi.delete(`v1/whatsapp-sessions/${sessionId}`);
    dispatch(
      whatsappPlaygroundState([{ key: "deleteSession.loading", value: false }]),
    );
    return response;
  } catch (error) {
    dispatch(
      whatsappPlaygroundState([{ key: "deleteSession.loading", value: false }]),
    );
    toast.error(error?.response?.data?.message || "Failed to delete session");
    throw error;
  }
};

export const fetchPlaygroundHistoryAPI = async (sessionId) => {
  try {
    const res = await axiosApi.get(`v1/whatsapp-sessions/history/${sessionId}`);
    const rawMessages = res?.data?.data || res?.data || [];
    const arr = Array.isArray(rawMessages) ? rawMessages : [];
    return arr.map(normalizeMessage);
  } catch {
    return [];
  }
};

const whatsappPlaygroundSlice = createSlice({
  name: "whatsappPlayground",
  initialState,
  reducers: {
    whatsappPlaygroundState: (state, { payload }) => {
      if (Array.isArray(payload)) {
        for (const obj of payload) _.set(state, obj.key, obj.value);
      } else {
        _.set(state, payload.key, payload.value);
      }
    },
  },
});

export const { whatsappPlaygroundState } = whatsappPlaygroundSlice.actions;

const { reducer } = whatsappPlaygroundSlice;

export default reducer;
