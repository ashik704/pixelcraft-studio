"use client";
import { useState } from "react";
import { Picture } from "./Art";

export function Gallery({ images, name, color }: { images: { src: string; alt: string }[]; name: string; color: string }) {
  const [current, setCurrent] = useState(0);
  const main = images[current];
  return (
    <div className="grid content-start gap-3">
      <div className="group"><Picture key={current} src={main?.src ?? null} alt={main?.alt ?? name} hint={name} color={color} zoom eager className="aspect-square rounded-[2.500rem]" /></div>
      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-3">
          {images.map((img, i) => (
            <li key={i}>
              <button type="button" onClick={() => setCurrent(i)} aria-label={img.alt} aria-current={i === current} className="block w-full overflow-hidden rounded-2xl border-4 border-transparent transition-transform hover:-translate-y-1 aria-[current=true]:border-berry">
                <img src={img.src} alt="" className="aspect-square w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
