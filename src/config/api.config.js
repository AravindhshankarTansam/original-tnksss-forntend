// src/config/api.config.js
const BASE_URL ="http://localhost:8000";

export const API = {
  SEND_OTP: `${BASE_URL}/api/send-otp`,
  VERIFY_OTP: `${BASE_URL}/api/verify-otp`,
  SET_PASSWORD: `${BASE_URL}/api/set-password`,
  SLIDER: `${BASE_URL}/public/sliders`,
  FOOTER: `${BASE_URL}/public/footers`,
  HERO_TEXT: `${BASE_URL}/public/hero-texts`,
  ABOUT_US: `${BASE_URL}/public/about-us`,
  GALLERY: `${BASE_URL}/public/galleries`,
  SEND_MAIL: `${BASE_URL}/api/send-mail`,
};
