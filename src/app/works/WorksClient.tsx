"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { urlForImage } from "../../../sanity/lib/image";

interface Work {
  _id: string;
  title: string;
  slug: string;
  mainImage: any;
  medium: string;
  price: number;
  year: string;
  isSold?: boolean;
  category: { title: string };
}

interface WorksClientProps {
  works: Work[];
  categories: { _id: string; title: string }[];
}

export default function WorksClient({ works, categories }: WorksClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredWorks =
    activeCategory === "All"
      ? works
      : works.filter((w) => w.category?.title === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-serif text-gray-900 mb-12">Works</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-16">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 text-sm tracking-wide transition-colors ${
            activeCategory === "All"
              ? "bg-black text-white"
              : "bg-white text-gray-500 hover:bg-gray-100 hover:text-black border border-gray-200"
          }`}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setActiveCategory(cat.title)}
            className={`px-4 py-2 text-sm tracking-wide transition-colors ${
              activeCategory === cat.title
                ? "bg-black text-white"
                : "bg-white text-gray-500 hover:bg-gray-100 hover:text-black border border-gray-200"
            }`}>
            {cat.title}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        <AnimatePresence>
          {filteredWorks.map((work) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={work._id}>
              <Link
                href={`/works/${work.slug}`}
                className="group cursor-pointer flex flex-col h-full">
                <div className="relative aspect-square w-full overflow-hidden bg-gray-100 mb-6">
                  {work.mainImage && (
                    <Image
                      src={urlForImage(work.mainImage).url()}
                      alt={work.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  )}
                  {work.isSold && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs tracking-wider uppercase text-gray-900 border border-gray-100/50">
                      Sold
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-serif text-gray-900 mb-1">
                  {work.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {work.category?.title} • {work.year}
                </p>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
        {filteredWorks.length === 0 && (
          <div className="col-span-full py-24 text-center text-gray-500">
            No works found in this category.
          </div>
        )}
      </motion.div>
    </div>
  );
}
