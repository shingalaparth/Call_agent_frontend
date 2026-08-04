import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";
import { axiosApi } from "@/shared/utils/axios";
import { routes } from "@/app/routes/paths";

const initialState = {
  voiceAssistantList: { loading: false, data: null },
  voiceAssistant: { loading: false, data: null },
  voices: { loading: false, data: null },
  voiceAssistantDetails: { loading: false, data: null },
  createVoiceAssistant: { loading: false, data: null },
  updateVoiceAssistant: { loading: false, data: null },
  deleteVoiceAssistant: { loading: false },
  cloneVoiceAssistant: { loading: false, data: null },
};

// POST create assistant api
export const createVoiceAssistantAPI = (payload) => async (dispatch) => {
  try {
    dispatch(
      voiceAssistantState([
        { key: "createVoiceAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.post(`v1/admin/assistant/create`, payload);
    if (response) {
      dispatch(
        voiceAssistantState([
          { key: "createVoiceAssistant.loading", value: false },
          { key: "createVoiceAssistant.data", value: response?.data?.data },
        ]),
      );
      toast.success("Assistant created successfully!");
    }
    return response;
  } catch (error) {
    dispatch(
      voiceAssistantState([
        { key: "createVoiceAssistant.loading", value: false },
      ]),
    );
    toast.error(
      error?.response?.data?.message || "Failed to create voice assistant",
    );
  }
};

// PUT update assistant api
export const updateVoiceAssistantAPI = (id, payload) => async (dispatch) => {
  try {
    dispatch(
      voiceAssistantState([
        { key: "updateVoiceAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.put(
      `v1/admin/assistant/update/${id}`,
      payload,
    );
    if (response) {
      dispatch(
        voiceAssistantState([
          { key: "updateVoiceAssistant.loading", value: false },
          { key: "updateVoiceAssistant.data", value: response?.data?.data },
        ]),
      );
      toast.success("Assistant updated successfully!");
    }
    return response;
  } catch (error) {
    dispatch(
      voiceAssistantState([
        { key: "updateVoiceAssistant.loading", value: false },
      ]),
    );
    toast.error(error?.response?.data?.message || "Failed to update assistant");
  }
};

// GET Assistant details api
export const voiceAssistantDetailsApi = (assistantId) => async (dispatch) => {
  try {
    dispatch(
      voiceAssistantState([
        { key: "voiceAssistantDetails.loading", value: true },
      ]),
    );
    const response = await axiosApi.get(
      `v1/admin/assistant/get/${assistantId}`,
    );
    if (response) {
      dispatch(
        voiceAssistantState([
          { key: "voiceAssistantDetails.loading", value: false },
          { key: "voiceAssistantDetails.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      voiceAssistantState([
        { key: "voiceAssistantDetails.loading", value: false },
      ]),
    );
    console.error(
      error?.response?.data?.message || "Failed to fetch assistant details",
    );
    toast.error(
      error?.response?.data?.message || "Failed to fetch assistant details",
    );
    return null;
  }
};

// DELETE assistant api
export const deleteAssistantAPI = (id) => async (dispatch) => {
  try {
    dispatch(
      voiceAssistantState([
        { key: "deleteVoiceAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.delete(`v1/admin/assistant/${id}`);
    if (response) {
      toast.success(response?.data?.message);
      dispatch(
        voiceAssistantState([
          { key: "deleteVoiceAssistant.loading", value: false },
        ]),
      );
    }
    return response;
  } catch (error) {
    toast.error(error?.response?.data?.message);
    dispatch(
      voiceAssistantState([
        { key: "deleteVoiceAssistant.loading", value: false },
      ]),
    );
  }
};

// GET Assistant detail by id (used in assistant view public page)
export const fetchAssistantById = (assistantId) => async (dispatch) => {
  try {
    dispatch(
      voiceAssistantState([{ key: "voiceAssistant.loading", value: true }]),
    );
    const response = await axiosApi.get(`v1/admin/assistant/id/${assistantId}`);
    if (response) {
      dispatch(
        voiceAssistantState([
          { key: "voiceAssistant.loading", value: false },
          { key: "voiceAssistant.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      voiceAssistantState([{ key: "voiceAssistant.loading", value: false }]),
    );
    console.error(error?.response?.data?.message);
  }
};

// Assistant list for public page
export const fetchVoiceAssistantListAPI =
  (payload = {}) =>
  async (dispatch) => {
    try {
      dispatch(
        voiceAssistantState([
          { key: "voiceAssistantList.loading", value: true },
        ]),
      );
      const response = await axiosApi.post(`v1/admin/assistant/list`, payload);
      if (response) {
        dispatch(
          voiceAssistantState([
            { key: "voiceAssistantList.loading", value: false },
            { key: "voiceAssistantList.data", value: response?.data?.data },
          ]),
        );
      }
      return response;
    } catch (error) {
      dispatch(
        voiceAssistantState([
          { key: "voiceAssistantList.loading", value: false },
        ]),
      );
      console.error(error?.response?.data?.message);
    }
  };

// GET voices list
export const getVoices = () => async (dispatch) => {
  try {
    dispatch(voiceAssistantState([{ key: "voices.loading", value: true }]));
    const response = await axiosApi.get(`v1/admin/voice-gallery`);
    if (response) {
      dispatch(
        voiceAssistantState([
          { key: "voices.loading", value: false },
          { key: "voices.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(voiceAssistantState([{ key: "voices.loading", value: false }]));
    console.error(error?.response?.data?.message);
  }
};

//assistant clone api
export const cloneAssistantApi = (payload, navigate) => async (dispatch) => {
  try {
    dispatch(
      voiceAssistantState([
        { key: "cloneVoiceAssistant.loading", value: true },
      ]),
    );
    const response = await axiosApi.post(
      `v1/admin/assistant/clone-assistant`,
      payload,
    );
    if (response) {
      dispatch(
        voiceAssistantState([
          { key: "cloneVoiceAssistant.loading", value: false },
          { key: "cloneVoiceAssistant.data", value: response?.data?.data },
        ]),
      );
      toast.success(response?.data?.message || "Assistant cloned successfully");
      const slug = response?.data?.data;
      if (slug) {
        navigate(routes.wk.voiceAssistant.details(slug));
      } else {
        console.error("Missing slug in clone assistant response");
      }
    }
    return response;
  } catch (error) {
    dispatch(
      voiceAssistantState([
        { key: "cloneVoiceAssistant.loading", value: false },
      ]),
    );
    toast.error(error?.response?.data?.message || "Failed to clone assistant");
  }
};

const voiceAssistantSlice = createSlice({
  name: "voiceAssistant",
  initialState: initialState,
  reducers: {
    voiceAssistantState: (state, { payload }) => {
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

export const { voiceAssistantState } = voiceAssistantSlice.actions;

const { reducer } = voiceAssistantSlice;

export default reducer;
