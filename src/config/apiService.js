// src/apiconfig/apiService.js
import {API} from "./api.config";


// Step 1: send OTP
export const sendOtp = async (data) => {
  const res = await fetch(API.SEND_OTP, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to send OTP");
  return res.json();
};

// Step 2: verify OTP
export const verifyOtp = async (data) => {
  const res = await fetch(API.VERIFY_OTP, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to verify OTP");
  return json;
};


// Step 3: set password
export const setPassword = async (data) => {
  const res = await fetch(API.SET_PASSWORD, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  let json;
  try {
    json = await res.json();
  } catch (e) {
    // The response was not JSON (likely an HTML error page)
    throw new Error("Server error. Please check Laravel logs.");
  }

  if (!res.ok) throw new Error(json.message || "Failed to set password");
  return json;
};

export const getSlider = async () => {
  const res = await fetch(API.SLIDER);
  const json = await res.json();
  console.log("📌 Slider API response:", json);
  return json;
};