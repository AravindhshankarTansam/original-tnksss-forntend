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

export const getFooter = async () => {
  const res = await fetch(API.FOOTER);
  if (!res.ok) throw new Error("Failed to fetch footer");
  const json = await res.json();
  console.log("📌 Footer API response:", json);
  return json;
};

export const getHeroText = async () => {
  const res = await fetch(API.HERO_TEXT);
  if (!res.ok) throw new Error("Failed to fetch hero text");
  const json = await res.json();
  console.log("📌 HeroText API response:", json);
  return json;
};

export const getAboutUs = async () => {
  const res = await fetch(API.ABOUT_US);
  if (!res.ok) throw new Error("Failed to fetch About Us data");

  const json = await res.json();
  console.log("📌 About Us API response:", json);

  // Extract the data array
  return Array.isArray(json.data) ? json.data : [];
};


export const getGallery = async () => {
  const res = await fetch(API.GALLERY);
  if (!res.ok) throw new Error("Failed to fetch gallery data");

  const json = await res.json();
  console.log("📌 Gallery API response:", json);

  return Array.isArray(json.data) ? json.data : [];
};

export async function sendMail(payload) {
  try {
    const res = await fetch(API.SEND_MAIL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (error) {
    console.error("Send Mail API Error:", error);
    return { success: false, message: "Something went wrong" };
  }
}

