"use client";

import { useEffect, useState } from "react";

const banners = ["HI", "HI2", "HI3"].map(
  (name) =>
    `https://digifine.in/_next/image?url=%2Fimages%2Fbanner-image%2Fhome%2F${name}.webp&w=1200&q=75`
);

export default function BannerSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setActive((active + 1) % banners.length), 3000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div>
      <div className="overflow-hidden rounded-2xl shadow-xl shadow-slate-200">
        <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${active * 100}%)` }}>
          {banners.map((src, i) => (
            <img key={src} src={src} alt={`Digifine school banner ${i + 1}`} className="w-full shrink-0" />
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {banners.map((src, i) => (
          <button
            key={src}
            onClick={() => setActive(i)}
            aria-label={`Show banner ${i + 1}`}
            className={`h-2.5 rounded-full ${i === active ? "w-8 bg-blue-600" : "w-2.5 bg-slate-300"}`}
          />
        ))}
      </div>
    </div>
  );
}