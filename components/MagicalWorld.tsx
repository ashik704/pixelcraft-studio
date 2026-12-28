"use client";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { Art, artFor, Landscape } from "./Art";

export type Friend = { name: string; message: string; image: string | null };

// Left and bottom in percent, and how far each friend follows the mouse
const spots = [[4, 5, 14], [32, 25, 8], [55, 4, 16], [75, 28, 7], [10, 54, 26], [44, 60, 24], [76, 62, 20]];

export function MagicalWorld({ friends, image, hint }: { friends: Friend[]; image: string | null; hint: string }) {
  const [awake, setAwake] = useState(-1);
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String(((e.clientX - box.left) / box.width) * 2 - 1));
    e.currentTarget.style.setProperty("--my", String(((e.clientY - box.top) / box.height) * 2 - 1));
  };
  return (
    <div onPointerMove={follow} className="relative h-[30rem] overflow-hidden sm:h-[36rem] lg:h-[42rem]">
      {image ? <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" /> : <Landscape className="absolute inset-0 size-full" />}
      {friends.slice(0, spots.length).map((friend, i) => {
        const [left, bottom, d] = spots[i];
        const kind = artFor(friend.name);
        const open = awake === i;
        return (
          <button
            key={friend.name}
            type="button"
            aria-label={friend.name}
            onPointerEnter={(e) => e.pointerType === "mouse" && setAwake(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setAwake(-1)}
            onFocus={() => setAwake(i)}
            onBlur={() => setAwake(-1)}
            onClick={() => setAwake(i)}
            className={`drift absolute w-[23%] max-w-52 rounded-3xl ${open ? "z-20" : ""}`}
            style={{ left: `${left}%`, bottom: `${bottom}%`, "--d": d } as CSSProperties}
          >
            <span className={`block ${kind === "balloon" ? "bob" : ""}`}>
              <span className={`block origin-bottom ${open ? "wake" : ""}`}>
                {friend.image ? <img src={friend.image} alt="" className="w-full" /> : <Art kind={kind} className="w-full" />}
              </span>
            </span>
            {open && (
              <span className={`absolute bottom-[96%] w-max max-w-44 rounded-2xl bg-white px-4 py-2.5 text-left font-bold sm:max-w-60 ${left < 25 ? "left-0" : left > 60 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
                {friend.message}
              </span>
            )}
          </button>
        );
      })}
      <p className="sr-only" aria-live="polite">{friends[awake]?.message}</p>
      {hint && <p className="pointer-events-none absolute top-3 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-full bg-white/85 px-5 py-2 text-center font-bold">{hint}</p>}
    </div>
  );
}
