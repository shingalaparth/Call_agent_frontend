import { axiosApi } from "@/shared/utils/axios";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";
import toast from "react-hot-toast";

const initialState = {
  getFiles: { loading: false, data: null },
  deleteFile: { loading: false, data: null },
  initUpload: { loading: false, data: null },
  chunkUpload: { loading: false, data: null },
  completeUpload: { loading: false, data: null },
  polling: { loading: false },
};

// GET files list
export const getFilesApi = () => async (dispatch) => {
  try {
    dispatch(knowledgeBaseState([{ key: "getFiles.loading", value: true }]));
    const response = await axiosApi.get(`v1/knowledge-base/files`);
    if (response) {
      dispatch(
        knowledgeBaseState([
          { key: "getFiles.loading", value: false },
          { key: "getFiles.data", value: response.data.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(knowledgeBaseState([{ key: "getFiles.loading", value: false }]));
    console.error(error?.response?.data?.message);
    return { error: true, message: error?.response?.data?.message };
  }
};

// intialize file upload
export const initializeFileUpload = (payload) => async (dispatch) => {
  try {
    dispatch(knowledgeBaseState([{ key: "initUpload.loading", value: true }]));
    const response = await axiosApi.post(`v1/knowledge-base/upload/start`, payload);
    if (response) {
      dispatch(
        knowledgeBaseState([
          { key: "initUpload.loading", value: false },
          { key: "initUpload.data", value: response?.data?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(knowledgeBaseState([{ key: "initUpload.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to Upload File");
  }
};

// upload chunk
export const chunkUploadApi = (sessionId, payload) => async (dispatch) => {
  try {
    dispatch(knowledgeBaseState([{ key: "chunkUpload.loading", value: true }]));
    const response = await axiosApi.post(
      `v1/knowledge-base/upload/chunk/${sessionId}`,
      payload
    );
    if (response) {
      dispatch(
        knowledgeBaseState([
          { key: "chunkUpload.loading", value: false },
          { key: "chunkUpload.data", value: response?.data?.data },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(knowledgeBaseState([{ key: "chunkUpload.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to Upload File");
  }
};

//file upload complete api
export const uploadCompleteApi = (sessionId) => async (dispatch) => {
  try {
    dispatch(knowledgeBaseState([{ key: "completeUpload.loading", value: true }]));
    const response = await axiosApi.post(`v1/knowledge-base/upload/complete/${sessionId}`);
    if (response) {
      dispatch(
        knowledgeBaseState([
          { key: "completeUpload.loading", value: false },
          { key: "completeUpload.data", value: response?.data?.data },
        ])
      );
      toast.success(response.data.message || "File upload complete");
    }
    return response;
  } catch (error) {
    dispatch(knowledgeBaseState([{ key: "completeUpload.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to Upload File");
  }
};

// DELETE file
export const deleteFileApi = (collectionName) => async (dispatch) => {
  try {
    dispatch(knowledgeBaseState([{ key: "deleteFile.loading", value: true }]));
    const response = await axiosApi.delete(
      `v1/knowledge-base/collection/${collectionName}`
    );
    if (response) {
      dispatch(
        knowledgeBaseState([
          { key: "deleteFile.loading", value: false },
          { key: "deleteFile.data", value: response?.data?.data },
        ])
      );
      toast.success(response.data.message || "Files Deleted successfully!");
    }
    return response;
  } catch (error) {
    dispatch(knowledgeBaseState([{ key: "deleteFile.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to delete File");
  }
};

// polling for progressing files
export const pollingProgressApi = (ragFileId) => async (dispatch, getState) => {
  try {
    dispatch(knowledgeBaseState([{ key: "polling.loading", value: true }]));
    const response = await axiosApi.get(`v1/knowledge-base/files/${ragFileId}`);

    if (response) {
      const updatedFile = response?.data?.data;

      // Get current files list
      const state = getState().knowledgeBase;
      const currentFiles = state.getFiles?.data || [];

      // Replace just the matching file with updated one
      const updatedFiles = currentFiles.map((file) =>
        file._id === ragFileId ? { ...file, ...updatedFile } : file
      );

      dispatch(
        knowledgeBaseState([
          { key: "polling.loading", value: false },
          { key: "getFiles.data", value: updatedFiles },
        ])
      );
    }
    return response;
  } catch (error) {
    dispatch(knowledgeBaseState([{ key: "polling.loading", value: false }]));
    toast.error(error?.response?.data?.message || "File Upload Failed");
  }
};

const knowledgeBaseSlice = createSlice({
  name: "knowledgeBase",
  initialState: initialState,
  reducers: {
    knowledgeBaseState: (state, { payload }) => {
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

export const { knowledgeBaseState } = knowledgeBaseSlice.actions;

const { reducer } = knowledgeBaseSlice;

export default reducer;
