"use client";
import Link from "next/link";
import { useState } from "react";
import { Art, artFor } from "./Art";
import { Stage } from "./three/Stage";

export type ShowcaseToy = { title: string; description: string; link: string | null; image: string | null };

export function Showcase({ toys }: { toys: ShowcaseToy[] }) {
  const [active, setActive] = useState(-1);
  const kinds = toys.map((toy) => artFor(toy.title));
  return (
    <>
      <Stage
        scene="showcase"
        kinds={kinds}
        active={active}
        className="relative h-72 sm:h-96 lg:h-[28rem]"
        fallback={<div className="flex h-full items-end justify-around">{kinds.map((kind, i) => <Art key={i} kind={kind} className="w-1/4 max-w-64" />)}</div>}
      />
      <ul className="mt-6 grid gap-4 sm:auto-cols-fr sm:grid-flow-col sm:gap-6">
        {toys.map((toy, i) => (
          <li key={toy.title} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(-1)} onFocus={() => setActive(i)} onBlur={() => setActive(-1)} className="group relative flex items-center gap-4 rounded-3xl bg-white/60 p-5 transition-colors hover:bg-white sm:block sm:text-center">
            {toy.image && <img src={toy.image} alt="" loading="lazy" className="size-20 rounded-2xl object-cover sm:mx-auto sm:mb-4 sm:size-28" />}
            <div>
              <h3>{toy.link ? <Link href={toy.link} className="after:absolute after:inset-0 group-hover:text-berry">{toy.title}</Link> : toy.title}</h3>
              <p className="mt-1.5 text-soft">{toy.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
