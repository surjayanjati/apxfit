import { request } from "./apiClient";
import { api } from "./api";
import { userAsyncStorageUtils } from "../utils/asyncStorageUtils";
import type {
  LoginRequestBody,
  LoginResponse,
  OTPVerifyRequestBody,
  OTPVerifyResponse,
} from "../Interface/userInterface";

export const userService = {
  login: async (data: LoginRequestBody): Promise<LoginResponse> => {
    const res = await request<LoginResponse>(api.auth.user.login, {
      body: { email: data.email },
    });
    if (res.jwtToken) {
      await userAsyncStorageUtils.saveUserToken(res.jwtToken);
    }
    return res;
  },

  otpVerify: async (data: OTPVerifyRequestBody): Promise<OTPVerifyResponse> => {
    const token = await userAsyncStorageUtils.getUserToken();
    if (!token) {
      throw new Error("Session expired. Please login again.");
    }
    const res = await request<OTPVerifyResponse>(api.auth.user.verifyOtp, {
      body: { email: data.email, otp: Number(data.otp) },
      token,
    });
    return res;
  },

  getMe: async (): Promise<LoginResponse> => {
    const token = await userAsyncStorageUtils.getUserToken();
    if (!token) {
      throw new Error("Not authenticated");
    }
    return request<LoginResponse>(api.auth.user.getMe, { token });
  },

  updateDetails: async (
    data: Record<string, unknown>
  ): Promise<{ success: boolean; data?: unknown }> => {
    const token = await userAsyncStorageUtils.getUserToken();
    if (!token) throw new Error("Not authenticated");
    return request(api.auth.user.updateDetails, { body: data, token });
  },
};
