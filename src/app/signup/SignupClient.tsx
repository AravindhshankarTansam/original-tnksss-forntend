"use client";

import { useState } from "react";
import { sendOtp, verifyOtp, setPassword } from "../../config/apiService";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up Page | TNKSSS",
  description: "This is Sign Up Page for Startup Nextjs Template",
};

const SignupPage = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    otp: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"success" | "error" | "">("");


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSendOtp = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await sendOtp({
      name: form.name,
      email: form.email,
      mobile: form.mobile,
    });
    setMessage(res.message);
    setStatus("success"); // ✅ set success
    setStep(2);
  } catch (err: any) {
    setMessage(err.message || "Failed to send OTP");
    setStatus("error"); // ✅ set error
  } finally {
    setLoading(false);
  }
};

const handleVerifyOtp = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await verifyOtp({
      mobile: form.mobile,
      otp: form.otp,
    });
    setMessage(res.message);
    setStatus("success"); // ✅ success
    setStep(3);
  } catch (err: any) {
    setMessage(err.message || "Invalid OTP");
    setStatus("error"); // ✅ error
  } finally {
    setLoading(false);
  }
};

const handleSetPassword = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await setPassword({
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      password: form.password,
    });
    setMessage(res.message);
    setStatus("success"); // ✅ success
    setStep(1);
    setForm({ name: "", email: "", mobile: "", otp: "", password: "" });
  } catch (err: any) {
    setMessage(err.message || "Failed to set password");
    setStatus("error"); // ✅ error
  } finally {
    setLoading(false);
  }
};


  return (
    <section className="pt-36 pb-16">
      <div className="shadow-three dark:bg-dark mx-auto max-w-[500px] rounded-sm bg-white px-6 py-10 sm:p-[60px]">
        <h2 className="text-2xl font-bold text-center mb-4">
          {step === 1 && "Create your account"}
          {step === 2 && "Verify OTP"}
          {step === 3 && "Set Password"}
        </h2>

        {message && (
          <p
            className={`text-center text-sm mb-3 ${
              status === "success" ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}


        {/* Step 1: Send OTP */}
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-primary dark:focus:border-primary w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden transition-all duration-300 dark:border-transparent dark:bg-[#2C303B] dark:focus:shadow-none mb-4"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-primary dark:focus:border-primary w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden transition-all duration-300 dark:border-transparent dark:bg-[#2C303B] dark:focus:shadow-none mb-4"
            />
            <input
              type="text"
              name="mobile"
              placeholder="Mobile"
              value={form.mobile}
              onChange={handleChange}
              className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-primary dark:focus:border-primary w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden transition-all duration-300 dark:border-transparent dark:bg-[#2C303B] dark:focus:shadow-none mb-5"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 rounded"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {/* Step 2: Verify OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
              className="w-full border p-2 mb-3"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 rounded"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        )}

        {/* Step 3: Set Password */}
        {step === 3 && (
          <form onSubmit={handleSetPassword}>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border p-2 mb-3"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 rounded"
            >
              {loading ? "Saving..." : "Set Password"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default SignupPage;
