"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, productName }: { images: string[], productName: string }) {
  const [activeImage, setActiveImage] = useState(0);

  // Fallback if no images
  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-slate-100 rounded-3xl flex items-center justify-center border border-slate-200">
        <span className="text-slate-400 text-lg">[ No Image Available ]</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="aspect-square bg-white rounded-3xl border border-slate-200 overflow-hidden relative group">
        <Image
          src={images[activeImage]}
          alt={`${productName} view ${activeImage + 1}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(idx)}
              className={cn(
                "relative w-24 h-24 rounded-xl border-2 overflow-hidden shrink-0 bg-white transition-all",
                activeImage === idx ? "border-blue-600 ring-2 ring-blue-100" : "border-slate-200 hover:border-slate-300"
              )}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
