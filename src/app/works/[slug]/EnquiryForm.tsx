"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "@/components/ui/Modal";

interface EnquiryFormProps {
  artworkName: string;
  isOpen: boolean;
  onClose: () => void;
}

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function EnquiryForm({
  artworkName,
  isOpen,
  onClose,
}: EnquiryFormProps) {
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
        body: JSON.stringify({ ...data, subject: `Enquiry: ${artworkName}` }),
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

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Enquire about Artwork">
      <div className="space-y-6">
        <p className="text-sm text-gray-500">
          Interested in <strong>{artworkName}</strong>? Fill out the form below
          and we will get back to you shortly.
        </p>

        {status === "success" ? (
          <div className="p-4 bg-green-50 text-green-800 text-sm rounded-md">
            Thank you! Your enquiry has been sent successfully. We will be in
            touch soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                {...register("name", { required: true })}
                id="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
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
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-black focus:border-black outline-none transition-colors"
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
              className="w-full py-3 px-4 bg-black text-white text-sm tracking-wide hover:bg-gray-900 transition-colors disabled:opacity-50">
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
