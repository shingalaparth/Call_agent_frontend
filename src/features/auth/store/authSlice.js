import { axiosApi } from "@/shared/utils/axios";
import toast from "@/shared/utils/toast";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

const initialState = {
  googleLogin: { loading: false, data: null },
  signOut: { loading: false },
  emailLogin: {
    sendOtp: { loading: false, data: null },
    verifyOtp: { loading: false, data: null },
  },
  register: {
    sendOtp: { loading: false, data: null },
    verifyOtp: { loading: false, data: null },
    organization: { loading: false, data: null },
  },
};

// GET Google login link
export const googleLoginAPI = () => async (dispatch) => {
  try {
    dispatch(authState([{ key: "googleLogin.loading", value: true }]));
    const response = await axiosApi.get(`v1/auth/generate-google-login-url`);
    if (response) {
      dispatch(authState([{ key: "googleLogin.loading", value: false }]));
    }
    return response;
  } catch (error) {
    dispatch(authState([{ key: "googleLogin.loading", value: false }]));
    toast.error(
      error?.response?.data?.message || "Failed to connect to server",
    );
    return {
      error: true,
      message: error?.response?.data?.message || "Failed to connect to server",
    };
  }
};

// POST Send OTP to email
export const sendOtpAPI = (email) => async (dispatch) => {
  try {
    dispatch(authState([{ key: "emailLogin.sendOtp.loading", value: true }]));
    const response = await axiosApi.post("v1/auth/send-otp", { email });
    if (response) {
      dispatch(
        authState([
          { key: "emailLogin.sendOtp.loading", value: false },
          { key: "emailLogin.sendOtp.data", value: response.data },
        ]),
      );
      toast.success("OTP sent successfully to your email");
    }
    return response;
  } catch (error) {
    dispatch(authState([{ key: "emailLogin.sendOtp.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to send OTP");
    return {
      error: true,
      message: error?.response?.data?.message || "Failed to send OTP",
    };
  }
};

// POST Verify OTP
export const verifyOtpAPI = (email, otp) => async (dispatch) => {
  try {
    dispatch(authState([{ key: "emailLogin.verifyOtp.loading", value: true }]));
    const response = await axiosApi.post("v1/auth/verify-otp", { email, otp });
    if (response) {
      dispatch(
        authState([
          { key: "emailLogin.verifyOtp.loading", value: false },
          { key: "emailLogin.verifyOtp.data", value: response.data },
        ]),
      );
      toast.success("Login successful!");
    }
    return response;
  } catch (error) {
    dispatch(
      authState([{ key: "emailLogin.verifyOtp.loading", value: false }]),
    );
    toast.error(error?.response?.data?.message || "Invalid OTP");
    return {
      error: true,
      message: error?.response?.data?.message || "Invalid OTP",
    };
  }
};

// POST Register — send OTP for a new account
export const registerSendOtpAPI =
  ({ email, first_name, last_name }) =>
  async (dispatch) => {
    try {
      dispatch(authState([{ key: "register.sendOtp.loading", value: true }]));
      const response = await axiosApi.post("v1/auth/register/send-otp", {
        email,
        first_name,
        last_name,
      });
      if (response) {
        dispatch(
          authState([
            { key: "register.sendOtp.loading", value: false },
            { key: "register.sendOtp.data", value: response.data },
          ]),
        );
        toast.success("OTP sent successfully to your email");
      }
      return response;
    } catch (error) {
      dispatch(authState([{ key: "register.sendOtp.loading", value: false }]));
      toast.error(error?.response?.data?.message || "Failed to send OTP");
      return {
        error: true,
        status: error?.response?.status,
        message: error?.response?.data?.message || "Failed to send OTP",
      };
    }
  };

// POST Register — verify OTP (returns the access token in data)
export const registerVerifyOtpAPI = (email, otp) => async (dispatch) => {
  try {
    dispatch(authState([{ key: "register.verifyOtp.loading", value: true }]));
    const response = await axiosApi.post("v1/auth/register/verify-otp", {
      email,
      otp,
    });
    if (response) {
      dispatch(
        authState([
          { key: "register.verifyOtp.loading", value: false },
          { key: "register.verifyOtp.data", value: response.data },
        ]),
      );
      toast.success("Registration successful");
    }
    return response;
  } catch (error) {
    dispatch(authState([{ key: "register.verifyOtp.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Invalid OTP");
    return {
      error: true,
      status: error?.response?.status,
      message: error?.response?.data?.message || "Invalid OTP",
    };
  }
};

// POST Register — create organization (requires Bearer token)
export const registerOrganizationAPI = (name) => async (dispatch) => {
  try {
    dispatch(
      authState([{ key: "register.organization.loading", value: true }]),
    );
    const response = await axiosApi.post("v1/auth/register/organization", {
      name,
    });
    if (response) {
      dispatch(
        authState([
          { key: "register.organization.loading", value: false },
          { key: "register.organization.data", value: response.data },
        ]),
      );
      toast.success("Organization created successfully");
    }
    return response;
  } catch (error) {
    dispatch(
      authState([{ key: "register.organization.loading", value: false }]),
    );
    toast.error(
      error?.response?.data?.message || "Failed to create organization",
    );
    return {
      error: true,
      status: error?.response?.status,
      message:
        error?.response?.data?.message || "Failed to create organization",
    };
  }
};

// POST Sign out
export const signOutAPI = () => async (dispatch) => {
  try {
    dispatch(authState([{ key: "signOut.loading", value: true }]));
    const response = await axiosApi.post("v1/auth/logout");
    if (response) {
      dispatch(authState([{ key: "signOut.loading", value: false }]));
      toast.success("Logged out successfully!");
    }
    return response;
  } catch (error) {
    dispatch(authState([{ key: "signOut.loading", value: false }]));
    toast.error(error?.response?.data?.message || "Failed to log out");
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    authState: (state, { payload }) => {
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

export const { authState } = authSlice.actions;

const { reducer } = authSlice;

export default reducer;
