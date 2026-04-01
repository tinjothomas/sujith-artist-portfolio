"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormData>();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 bg-green-50 text-green-800 text-center rounded-lg border border-green-100">
        <h3 className="text-xl font-serif mb-2">Message Sent</h3>
        <p className="font-light">
          Thank you! Your message has been sent successfully. We will get back
          to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 px-6 py-2 bg-green-800 text-white rounded-md text-sm hover:bg-green-900 transition-colors">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            {...register("name", { required: true })}
            id="name"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
            required
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            {...register("email", { required: true })}
            id="email"
            type="email"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-gray-700 mb-1">
          Subject
        </label>
        <input
          {...register("subject", { required: true })}
          id="subject"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
          required
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          {...register("message", { required: true })}
          id="message"
          rows={6}
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
          required></textarea>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again later.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full md:w-auto px-8 py-4 bg-black text-white text-sm tracking-wide hover:bg-gray-900 transition-colors disabled:opacity-50">
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
