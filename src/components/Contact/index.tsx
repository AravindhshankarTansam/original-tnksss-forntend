"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { sendMail } from "@/config/apiService";
import NewsLatterBox from "./NewsLatterBox";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    try {
      const data = await sendMail({ name, email, message });

      if (data.success) {
        toast.success("✅ Message sent successfully!");
        form.reset();
      } else {
        toast.error("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="overflow-hidden py-16 md:py-20 lg:py-28">
      <Toaster position="top-right" />
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 lg:w-7/12 xl:w-8/12">
            <div className="mb-12 rounded-xs bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px]">
              <h2 className="mb-3 text-2xl font-bold">Need Help?</h2>
              <p className="mb-12 text-base font-medium text-body-color">
                Our support team will get back to you ASAP via email.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block mb-2">Your Name</label>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full border px-4 py-2 rounded"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2">Your Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full border px-4 py-2 rounded"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2">Your Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    className="w-full border px-4 py-2 rounded"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded bg-primary px-6 py-3 text-white hover:bg-primary/90"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
          <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <NewsLatterBox />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
