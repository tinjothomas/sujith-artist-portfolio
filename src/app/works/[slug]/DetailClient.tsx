"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PortableText } from "@portabletext/react";
import EnquiryForm from "./EnquiryForm";
import { urlForImage } from "../../../../sanity/lib/image";

interface DetailClientProps {
  work: any;
}

export default function DetailClient({ work }: DetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!work) return <div className="py-24 text-center">Artwork not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[3/4] w-full bg-gray-50">
          {work.mainImage && (
            <Image
              src={urlForImage(work.mainImage).url()}
              alt={work.title}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          )}
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col justify-center">
          <div className="mb-4">
            <span className="text-sm tracking-wide text-gray-500 uppercase">
              {work.category?.title}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            {work.title}
          </h1>

          <div className="space-y-4 mb-10 text-gray-600 font-light">
            {work.year && (
              <p>
                <span className="font-medium text-gray-900">Year:</span>{" "}
                {work.year}
              </p>
            )}
            {work.medium && (
              <p>
                <span className="font-medium text-gray-900">Medium:</span>{" "}
                {work.medium}
              </p>
            )}
            {work.dimensions && (
              <p>
                <span className="font-medium text-gray-900">Dimensions:</span>{" "}
                {work.dimensions}
              </p>
            )}
            {work.price && (
              <p>
                <span className="font-medium text-gray-900">Price:</span>{" "}
                {work.price.toLocaleString("en-IN", {
                  style: "currency",
                  currency: "INR",
                  maximumFractionDigits: 0,
                })}
              </p>
            )}
          </div>

          {work.description && (
            <div className="prose prose-gray font-light mb-12">
              <PortableText value={work.description} />
            </div>
          )}

          {work.isSold ? (
            <div className="w-full sm:w-auto px-8 py-4 bg-red-400 text-white text-base tracking-wide text-center font-bold border border-red-600 cursor-not-allowed">
              Sold
            </div>
          ) : (
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 bg-black text-white text-sm tracking-wide hover:bg-gray-900 transition-colors">
              Enquire about this piece
            </button>
          )}
        </motion.div>
      </div>

      <EnquiryForm
        artworkName={work.title}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
