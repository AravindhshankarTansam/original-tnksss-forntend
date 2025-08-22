// src/config/api.config.js
const BASE_URL ="http://127.0.0.1:8000";

export const API = {
  SEND_OTP: `${BASE_URL}/api/send-otp`,
  VERIFY_OTP: `${BASE_URL}/api/verify-otp`,
  SET_PASSWORD: `${BASE_URL}/api/set-password`,
};
