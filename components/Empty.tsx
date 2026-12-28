import Link from "next/link";
import type { ReactNode } from "react";
import { Playground, type ArtKind } from "./Art";

type Props = { title?: string; text?: string; button?: string; link?: string; kinds?: ArtKind[]; heading?: "h1" | "h2"; children?: ReactNode };

export function Empty({ title, text, button, link, kinds, heading: Heading = "h2", children }: Props) {
  return (
    <div className="grid items-center overflow-hidden rounded-[2.500rem] bg-white md:grid-cols-2">
      <Playground kinds={kinds} className="h-60 md:h-full md:min-h-80" />
      <div className="grid justify-items-start gap-4 p-7 sm:p-10">
        {title && <Heading className="text-3xl!">{title}</Heading>}
        {text && <p className="text-soft">{text}</p>}
        {button && link && <Link href={link} className="btn btn-berry">{button}</Link>}
        {children}
      </div>
    </div>
  );
}
