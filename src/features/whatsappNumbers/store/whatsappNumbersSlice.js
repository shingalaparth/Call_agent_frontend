import { axiosApi } from "@/shared/utils/axios";
import toast from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const handleError = (error, fallback) => {
  if (error?.response?.status === 502) {
    console.error("[WhatsApp Numbers] 502 error:", error?.response?.data);
    toast.error("Something went wrong. Please try again.");
  } else {
    toast.error(error?.response?.data?.message || fallback);
  }
};

const initialState = {
  whatsappNumberList: { loading: false, data: [] },
  whatsappNumberDetail: { loading: false, data: null },
  initiateNumber: { loading: false, data: null },
  verifyNumber: { loading: false },
  deleteNumber: { loading: false },
  updateProfile: { loading: false },
};

// GET all whatsapp phone numbers
export const fetchWhatsappNumbersAPI = () => async (dispatch) => {
  try {
    dispatch(
      whatsappNumbersState([
        { key: "whatsappNumberList.loading", value: true },
      ]),
    );
    const response = await axiosApi.get("v1/whatsapp-phone-numbers");
    if (response) {
      dispatch(
        whatsappNumbersState([
          { key: "whatsappNumberList.loading", value: false },
          { key: "whatsappNumberList.data", value: response?.data?.data || [] },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappNumbersState([
        { key: "whatsappNumberList.loading", value: false },
      ]),
    );
    handleError(error, "Failed to fetch WhatsApp numbers");
  }
};

// GET single whatsapp phone number detail
export const fetchWhatsappNumberDetailAPI = (id) => async (dispatch) => {
  try {
    dispatch(
      whatsappNumbersState([
        { key: "whatsappNumberDetail.loading", value: true },
      ]),
    );
    const response = await axiosApi.get(`v1/whatsapp-phone-numbers/${id}`);
    if (response) {
      dispatch(
        whatsappNumbersState([
          { key: "whatsappNumberDetail.loading", value: false },
          { key: "whatsappNumberDetail.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappNumbersState([
        { key: "whatsappNumberDetail.loading", value: false },
      ]),
    );
    handleError(error, "Failed to fetch number details");
  }
};

// POST initiate whatsapp phone number registration
export const initiateWhatsappNumberAPI = (payload) => async (dispatch) => {
  try {
    dispatch(
      whatsappNumbersState([{ key: "initiateNumber.loading", value: true }]),
    );
    const response = await axiosApi.post(
      "v1/whatsapp-phone-numbers/initiate",
      payload,
    );
    if (response) {
      dispatch(
        whatsappNumbersState([
          { key: "initiateNumber.loading", value: false },
          { key: "initiateNumber.data", value: response?.data?.data },
        ]),
      );
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappNumbersState([{ key: "initiateNumber.loading", value: false }]),
    );
    handleError(error, "Failed to initiate number registration");
    throw error;
  }
};

// POST verify OTP and register number
export const verifyWhatsappNumberAPI = (id, payload) => async (dispatch) => {
  try {
    dispatch(
      whatsappNumbersState([{ key: "verifyNumber.loading", value: true }]),
    );
    const response = await axiosApi.post(
      `v1/whatsapp-phone-numbers/${id}/verify-and-register`,
      payload,
    );
    if (response) {
      dispatch(
        whatsappNumbersState([{ key: "verifyNumber.loading", value: false }]),
      );
      toast.success(
        response?.data?.message ||
          "Number verified and registered successfully!",
      );
      dispatch(fetchWhatsappNumbersAPI());
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappNumbersState([{ key: "verifyNumber.loading", value: false }]),
    );
    handleError(error, "Verification failed. Please check the code.");
    throw error;
  }
};

// DELETE whatsapp phone number
export const deleteWhatsappNumberAPI = (id) => async (dispatch) => {
  try {
    dispatch(
      whatsappNumbersState([{ key: "deleteNumber.loading", value: true }]),
    );
    const response = await axiosApi.delete(`v1/whatsapp-phone-numbers/${id}`);
    if (response) {
      dispatch(
        whatsappNumbersState([{ key: "deleteNumber.loading", value: false }]),
      );
      toast.success(response?.data?.message || "Number removed successfully!");
      dispatch(fetchWhatsappNumbersAPI());
    }
    return response;
  } catch (error) {
    dispatch(
      whatsappNumbersState([{ key: "deleteNumber.loading", value: false }]),
    );
    handleError(error, "Failed to remove number");
    throw error;
  }
};

// PUT update whatsapp number profile
export const updateWhatsappNumberProfileAPI =
  (id, payload) => async (dispatch) => {
    try {
      dispatch(
        whatsappNumbersState([{ key: "updateProfile.loading", value: true }]),
      );
      const response = await axiosApi.put(
        `v1/whatsapp-phone-numbers/${id}/profile`,
        payload,
      );
      if (response) {
        dispatch(
          whatsappNumbersState([
            { key: "updateProfile.loading", value: false },
          ]),
        );
        toast.success(
          response?.data?.message || "Profile updated successfully!",
        );
        dispatch(fetchWhatsappNumbersAPI());
      }
      return response;
    } catch (error) {
      dispatch(
        whatsappNumbersState([{ key: "updateProfile.loading", value: false }]),
      );
      handleError(error, "Failed to update profile");
      throw error;
    }
  };

const whatsappNumbersSlice = createSlice({
  name: "whatsappNumbers",
  initialState,
  reducers: {
    whatsappNumbersState: (state, { payload }) => {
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

export const { whatsappNumbersState } = whatsappNumbersSlice.actions;

const { reducer } = whatsappNumbersSlice;

export default reducer;
