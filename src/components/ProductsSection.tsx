"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Box, Eye, X, Check } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES, ProductItem } from "@/data/siteData";

interface ProductsSectionProps {
  onRequestProductQuote?: (productName: string) => void;
}

export default function ProductsSection({
  onRequestProductQuote,
}: ProductsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    if (!activeProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProduct]);

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const visibleProducts = showAll ? filteredProducts : filteredProducts.slice(0, 6);

  return (
    <section
      id="products"
      className="bg-black py-24 lg:py-32 border-b border-[#FECB00]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                INNOVATION YOU CAN OWN
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
              Designed Digitally.{" "}
              <span className="text-[#FECB00]">Built Physically.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#B5B5B5]">
            Explore precision 3D-printed products, engineering components, educational
            models, and smart hardware developed at GlobalVeda Labs.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#FECB00]/20">
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#FECB00] text-black border-[#FECB00]"
                    : "bg-[#0A0A0A] text-[#B5B5B5] border-white/15 hover:border-[#FECB00] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group flex flex-col bg-[#0A0A0A] border border-[#FECB00]/25 hover:border-[#FECB00] transition-colors"
            >
              {/* Product Image */}
              <div className="relative aspect-[16/10] w-full bg-black overflow-hidden border-b border-[#FECB00]/20">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-black/90 border border-[#FECB00]/40 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#FECB00]">
                  {product.sku}
                </div>
                {product.customizable && (
                  <div className="absolute top-3 right-3 bg-[#FECB00] px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-black">
                    CUSTOMIZABLE
                  </div>
                )}
              </div>

              {/* Product Body */}
              <div className="flex flex-col flex-1 p-6">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D9A900] mb-1.5">
                  {product.category}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#FECB00] transition-colors">
                  {product.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#B5B5B5] leading-relaxed flex-1">
                  {product.description}
                </p>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#B5B5B5]">
                      ESTIMATE
                    </span>
                    <span className="text-sm font-bold text-[#FECB00]">
                      {product.pricePlaceholder}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="inline-flex items-center gap-2 border border-[#FECB00] bg-black px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Product</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {filteredProducts.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-3 bg-[#FECB00] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm cursor-pointer"
            >
              <span>{showAll ? "Show Featured Products" : "View All Products"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <a
            href="#contact"
            onClick={() => onRequestProductQuote?.("Custom Product")}
            className="inline-flex items-center gap-3 border border-[#FECB00] bg-black px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-colors clip-chamfer-sm"
          >
            <Box className="h-4 w-4" />
            <span>Request Custom Fabrication</span>
          </a>
        </div>
      </div>

      {/* Product Detail Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0A0A0A] border border-[#FECB00] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 border border-white/20 p-2 text-white hover:border-[#FECB00] hover:text-[#FECB00] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 relative aspect-square bg-black border border-[#FECB00]/30 overflow-hidden">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-7 space-y-4">
                <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FECB00]">
                  {activeProduct.sku} // {activeProduct.category}
                </div>
                <h3
                  id="modal-product-title"
                  className="font-display text-3xl font-black uppercase text-white"
                >
                  {activeProduct.name}
                </h3>
                <p className="text-sm text-[#B5B5B5] leading-relaxed">
                  {activeProduct.description}
                </p>

                <div className="space-y-2 pt-2">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/70">
                    SPECIFICATIONS
                  </p>
                  {activeProduct.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2 text-sm text-white">
                      <Check className="h-4 w-4 text-[#FECB00]" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#B5B5B5]">
                      PRICING
                    </span>
                    <span className="text-base font-bold text-[#FECB00]">
                      {activeProduct.pricePlaceholder}
                    </span>
                  </div>

                  <a
                    href="#contact"
                    onClick={() => {
                      onRequestProductQuote?.(activeProduct.name);
                      setActiveProduct(null);
                    }}
                    className="inline-flex items-center gap-2 bg-[#FECB00] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors"
                  >
                    <span>Inquire / Order</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
