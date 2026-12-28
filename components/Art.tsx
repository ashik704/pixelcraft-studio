import type { ReactNode } from "react";
import { tint } from "@/lib/shop";

const C = { fur: "#D99A5B", cream: "#FFE9CB", ink: "#38285A", berry: "#E8487C", honey: "#FFBE2E", blue: "#4FA9DC", mint: "#58B98A", lilac: "#A585E8", white: "#fff" };

const face = (y: number, gap = 17) => (
  <g fill={C.ink}>
    <circle cx={100 - gap} cy={y} r="5" /><circle cx={100 + gap} cy={y} r="5" />
  </g>
);
const wheel = (x: number, y: number, r = 17) => (
  <g><circle cx={x} cy={y} r={r} fill={C.ink} /><circle cx={x} cy={y} r={r / 2.2} fill={C.honey} /></g>
);
const star = "M100 38l19 40 44 6-32 31 8 44-39-21-39 21 8-44-32-31 44-6z";

const drawings = {
  teddy: (
    <>
      <g fill={C.fur}>
        <circle cx="66" cy="38" r="17" /><circle cx="134" cy="38" r="17" />
        <ellipse cx="50" cy="122" rx="15" ry="27" transform="rotate(28 50 122)" /><ellipse cx="150" cy="122" rx="15" ry="27" transform="rotate(-28 150 122)" />
        <ellipse cx="100" cy="135" rx="46" ry="44" /><circle cx="100" cy="66" r="43" />
        <circle cx="66" cy="170" r="20" /><circle cx="134" cy="170" r="20" />
      </g>
      <g fill={C.cream}>
        <ellipse cx="100" cy="138" rx="28" ry="29" /><ellipse cx="100" cy="80" rx="20" ry="15" />
        <circle cx="66" cy="171" r="11" /><circle cx="134" cy="171" r="11" />
      </g>
      <g fill="#FFB6C8"><circle cx="66" cy="38" r="9" /><circle cx="134" cy="38" r="9" /><circle cx="70" cy="76" r="7" /><circle cx="130" cy="76" r="7" /></g>
      {face(62)}
      <ellipse cx="100" cy="74" rx="7" ry="5" fill={C.ink} />
      <path d="M92 83q8 8 16 0" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M100 108l-24-12v24zM100 108l24-12v24z" fill={C.berry} /><circle cx="100" cy="108" r="7" fill={C.honey} />
    </>
  ),
  bunny: (
    <>
      <g fill={C.white}>
        <ellipse cx="80" cy="42" rx="13" ry="36" transform="rotate(-8 80 42)" /><ellipse cx="122" cy="42" rx="13" ry="36" transform="rotate(12 122 42)" />
        <ellipse cx="100" cy="146" rx="40" ry="40" /><circle cx="100" cy="96" r="36" /><ellipse cx="72" cy="180" rx="22" ry="11" /><ellipse cx="128" cy="180" rx="22" ry="11" />
      </g>
      <g fill="#FFB6C8"><ellipse cx="80" cy="44" rx="6" ry="25" transform="rotate(-8 80 44)" /><ellipse cx="122" cy="44" rx="6" ry="25" transform="rotate(12 122 44)" /><circle cx="76" cy="105" r="7" /><circle cx="124" cy="105" r="7" /></g>
      {face(93, 15)}
      <path d="M95 102h10l-5 6zM92 111q4 5 8 0q4 5 8 0" fill={C.berry} stroke={C.ink} strokeWidth="2" />
      <path d="M68 128q32 16 64 0v12q-32 16-64 0z" fill={C.mint} />
    </>
  ),
  elephant: (
    <>
      <g fill="#93AEDD">
        <rect x="52" y="138" width="28" height="46" rx="12" /><rect x="120" y="138" width="28" height="46" rx="12" />
        <ellipse cx="100" cy="128" rx="56" ry="42" /><circle cx="48" cy="78" r="32" /><circle cx="152" cy="78" r="32" /><circle cx="100" cy="82" r="42" />
      </g>
      <circle cx="48" cy="80" r="20" fill="#FFB6C8" /><circle cx="152" cy="80" r="20" fill="#FFB6C8" />
      <path d="M100 94v34q0 20 20 16" fill="none" stroke="#7C98CB" strokeWidth="19" strokeLinecap="round" />
      {face(76, 20)}
      <path d="M72 46q28-22 56 0l-10 10H82z" fill={C.honey} /><circle cx="100" cy="34" r="8" fill={C.berry} />
    </>
  ),
  train: (
    <>
      <rect x="28" y="60" width="62" height="86" rx="10" fill={C.berry} /><rect x="42" y="76" width="34" height="30" rx="6" fill="#DDF3FC" /><rect x="20" y="48" width="78" height="17" rx="8" fill={C.honey} />
      <rect x="84" y="92" width="86" height="54" rx="18" fill={C.blue} /><path d="M132 94V66h-8l-4-14h34l-4 14h-8v28z" fill={C.lilac} />
      <rect x="20" y="140" width="156" height="14" rx="7" fill={C.ink} />{wheel(50, 162, 20)}{wheel(106, 166)}{wheel(150, 166)}
      <circle cx="150" cy="116" r="8" fill={C.honey} /><g fill={C.white}><circle cx="140" cy="36" r="13" /><circle cx="160" cy="24" r="10" /></g>
    </>
  ),
  balloon: (
    <>
      <path d="M76 124l10 32M124 124l-10 32M100 126v30" stroke={C.ink} strokeWidth="3" />
      <ellipse cx="100" cy="72" rx="58" ry="62" fill={C.berry} /><ellipse cx="100" cy="72" rx="34" ry="62" fill={C.honey} /><ellipse cx="100" cy="72" rx="12" ry="62" fill={C.white} />
      <rect x="78" y="154" width="44" height="32" rx="9" fill={C.fur} /><rect x="74" y="150" width="52" height="10" rx="5" fill="#A8683A" />
    </>
  ),
  car: (
    <>
      <path d="M150 74V34" stroke={C.ink} strokeWidth="4" /><circle cx="150" cy="32" r="8" fill={C.honey} />
      <path d="M52 106q8-42 40-42h20q28 0 40 42z" fill={C.blue} /><path d="M66 102q6-26 26-26h4v26zM104 76h8q18 0 26 26h-34z" fill="#E6F7FF" />
      <rect x="18" y="98" width="164" height="50" rx="24" fill={C.berry} /><rect x="18" y="122" width="164" height="9" fill={C.white} opacity=".7" /><circle cx="172" cy="114" r="8" fill={C.honey} />
      {wheel(58, 150, 23)}{wheel(142, 150, 23)}
    </>
  ),
  blocks: (
    <>
      <rect x="28" y="116" width="68" height="68" rx="12" fill={C.blue} /><rect x="104" y="116" width="68" height="68" rx="12" fill={C.berry} /><rect x="66" y="42" width="68" height="68" rx="12" fill={C.honey} transform="rotate(-6 100 76)" />
      <circle cx="62" cy="150" r="18" fill={C.white} /><path d="M138 130l19 36h-38z" fill={C.white} /><rect x="85" y="61" width="30" height="30" rx="4" fill={C.white} transform="rotate(-6 100 76)" />
    </>
  ),
  bottle: (
    <>
      <path d="M86 34q0-16 14-16t14 16l6 20H80z" fill="#F3B277" /><rect x="66" y="52" width="68" height="24" rx="10" fill={C.berry} />
      <rect x="60" y="74" width="80" height="110" rx="26" fill={C.white} /><path d="M60 112q20-12 40 0t40 0v46q0 26-26 26H86q-26 0-26-26z" fill="#FFF0C4" />
      <path d="M118 96h14M112 116h20M118 136h14M112 156h20" stroke={C.lilac} strokeWidth="5" strokeLinecap="round" />
      <path d="M84 134c-12-12 6-22 9-9 4-13 21-3 9 9l-9 9z" fill={C.berry} />
    </>
  ),
  shirt: (
    <>
      <path d="M66 36l-46 28 18 36 20-10v84q0 10 10 10h64q10 0 10-10V90l20 10 18-36-46-28q-34 28-68 0z" fill={C.honey} />
      <path d="M66 36q34 28 68 0l-9-6q-25 16-50 0z" fill={C.berry} /><path d="M58 146h84v14H58z" fill={C.white} opacity=".8" />
      <path d={star} transform="translate(60 72) scale(.4)" fill={C.berry} />
    </>
  ),
  backpack: (
    <>
      <path d="M78 40q0-24 22-24t22 24" fill="none" stroke={C.ink} strokeWidth="9" /><rect x="28" y="106" width="30" height="58" rx="14" fill={C.blue} /><rect x="142" y="106" width="30" height="58" rx="14" fill={C.blue} />
      <path d="M44 88q0-54 56-54t56 54v78q0 18-18 18H62q-18 0-18-18z" fill={C.berry} /><rect x="62" y="112" width="76" height="56" rx="16" fill={C.honey} /><path d="M62 132h76" stroke={C.ink} strokeWidth="4" /><rect x="94" y="130" width="12" height="17" rx="5" fill={C.white} />
      {face(76)}<path d="M90 86q10 10 20 0" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  kite: (
    <>
      <path d="M118 16l52 62-70 68-38-82z" fill={C.berry} /><path d="M118 16l-18 130-38-82z" fill={C.honey} /><path d="M62 64l108 14-70 68z" fill={C.blue} opacity=".85" />
      <path d="M100 146q-44 6-34 26t-40 14" fill="none" stroke={C.ink} strokeWidth="3" /><path d="M66 158l-16-6 4 18zM66 158l16 4-12 12z" fill={C.mint} />
      <circle cx="150" cy="160" r="25" fill={C.white} /><path d="M150 135a25 25 0 010 50q-18-25 0-50" fill={C.mint} />
    </>
  ),
  hat: (
    <>
      <path d="M40 128q0-76 60-76t60 76z" fill={C.blue} /><path d="M78 56q-14 34-12 72h28V52q-10 0-16 4zM122 56q14 34 12 72h-28V52q10 0 16 4z" fill={C.honey} />
      <rect x="28" y="120" width="144" height="34" rx="17" fill={C.white} /><circle cx="100" cy="42" r="20" fill={C.berry} />
      <path d="M52 176h96" stroke={C.berry} strokeWidth="13" strokeLinecap="round" strokeDasharray="1 23" />
    </>
  ),
  crib: (
    <>
      <path d="M118 16a30 30 0 1024 42 34 34 0 01-24-42z" fill={C.honey} /><path d={star} transform="translate(26 12) scale(.32)" fill={C.white} />
      <rect x="24" y="80" width="13" height="104" rx="6" fill="#B97A48" /><rect x="163" y="80" width="13" height="104" rx="6" fill="#B97A48" />
      <rect x="32" y="128" width="136" height="36" rx="8" fill={C.white} /><path d="M80 128h88v36H80q-10-18 0-36z" fill={C.lilac} /><ellipse cx="58" cy="124" rx="22" ry="12" fill="#FFB6C8" />
      <g fill="#D99A5B"><rect x="28" y="92" width="144" height="10" rx="5" /><rect x="28" y="160" width="144" height="12" rx="6" />{[54, 78, 102, 126, 150].map((x) => <rect key={x} x={x - 4} y="96" width="7" height="68" />)}</g>
    </>
  ),
  kitchen: (
    <>
      <rect x="32" y="20" width="136" height="60" rx="14" fill="#FFB6C8" /><rect x="46" y="34" width="48" height="32" rx="7" fill="#DDF3FC" /><path d="M112 36v22M130 36v22M148 36v22" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <rect x="26" y="98" width="148" height="86" rx="14" fill={C.mint} /><rect x="20" y="92" width="160" height="15" rx="7" fill={C.fur} /><rect x="42" y="126" width="68" height="44" rx="9" fill={C.ink} /><rect x="50" y="134" width="52" height="28" rx="6" fill={C.honey} />
      <circle cx="142" cy="132" r="9" fill={C.white} /><circle cx="142" cy="158" r="9" fill={C.white} /><path d="M58 74h40v10q0 9-9 9H67q-9 0-9-9z" fill={C.berry} />
    </>
  ),
  puzzle: (
    <>
      <path d="M30 34h50q-6 24 14 24t14-24h60v52q-24-8-24 13t24 13v56h-56q8-24-14-24t-14 24H30v-58q24 8 24-12T30 86z" fill={C.lilac} />
      <path d="M108 34h60v52q-24-8-24 13h-36V80q-6-22 0-46z" fill={C.honey} /><path d="M30 110q24 8 24-12h42v46q-12 0-12 24H30z" fill={C.blue} />{face(116)}<path d="M90 128q10 9 20 0" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  star: <><path d={star} fill={C.honey} stroke={C.honey} strokeWidth="14" strokeLinejoin="round" />{face(98)}<path d="M90 112q10 10 20 0" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" /></>,
} satisfies Record<string, ReactNode>;

export type ArtKind = keyof typeof drawings;

const matches: [RegExp, ArtKind][] = [
  [/teddy|bear/, "teddy"], [/bunny|rabbit/, "bunny"], [/elephant/, "elephant"], [/train/, "train"], [/balloon/, "balloon"],
  [/\bcars?\b|remote|racer/, "car"], [/puzzle/, "puzzle"], [/kitchen|chef/, "kitchen"], [/block|educat|build/, "blocks"],
  [/backpack|school|\bbag/, "backpack"], [/cloth|shirt|dress|outfit/, "shirt"], [/baby|bottle/, "bottle"],
  [/outdoor|sport|kite|\bball/, "kite"], [/accessor|\bhats?\b/, "hat"], [/nurser|furnit|crib|\bbed/, "crib"], [/toy|game/, "teddy"],
];

/** Picks the drawing that suits a name, for content without a picture. */
export const artFor = (text: string): ArtKind => matches.find(([re]) => re.test(text.toLowerCase()))?.[1] ?? "star";

export function Art({ kind, className }: { kind: ArtKind; className?: string }) {
  return <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">{drawings[kind]}</svg>;
}

type PictureProps = { src: string | null; alt: string; hint?: string; color?: string; className?: string; zoom?: boolean; eager?: boolean };

/** The CMS picture, or a drawing on a pastel dotted block while there is none. */
export function Picture({ src, alt, hint, color, className = "", zoom, eager }: PictureProps) {
  const move = zoom ? "transition-transform duration-500 ease-out group-hover:scale-110" : "";
  return (
    <div className={`relative overflow-hidden ${tint(color)} ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} className={`absolute inset-0 size-full object-cover ${move}`} />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(#ffffff99_3px,transparent_3.5px)] bg-size-[26px_26px]">
          <span className="absolute size-[82%] rounded-[46%_54%_58%_42%/52%_44%_56%_48%] bg-white/55" />
          <Art kind={artFor(hint ?? alt)} className={`relative size-[66%] ${move}`} />
        </div>
      )}
    </div>
  );
}

/** Hills and sky, the backdrop for drawn scenes. */
export function Landscape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <circle cx="1010" cy="110" r="58" fill="#FFE89A" />
      <g fill="#fff"><path d="M180 130a30 30 0 0154-22 40 40 0 0174 8 26 26 0 014 52H196a26 26 0 01-16-38z" /><path d="M690 80a24 24 0 0142-18 32 32 0 0160 7 21 21 0 013 41H702a21 21 0 01-12-30z" /></g>
      <g fill="none" strokeWidth="22"><path d="M400 440a210 210 0 01420 0" stroke="#FFB6C8" /><path d="M422 440a188 188 0 01376 0" stroke="#FFE89A" /><path d="M444 440a166 166 0 01332 0" stroke="#D9C5FF" /></g>
      <path d="M0 380q200-120 430-30t420-10 350-10v270H0z" fill="#CDEFD8" />
      <path d="M0 460q260-110 560-20t640-60v220H0z" fill="#B8E6C8" />
      <path d="M0 540q340-90 660-20t540-30v110H0z" fill="#9AD8B0" />
      <path d="M560 600q-30-60 60-84t30-70 30-58" fill="none" stroke="#FFF3D6" strokeWidth="30" strokeLinecap="round" />
      {[[90, 380], [1120, 350], [350, 368], [905, 372]].map(([x, y], i) => (
        <g key={x}><rect x={x - 6} y={y} width="12" height="52" rx="5" fill="#B97A48" /><circle cx={x} cy={y - 18} r="38" fill={i % 2 ? "#FFB6C8" : "#7CCB9A"} /></g>
      ))}
    </svg>
  );
}

/** A small drawn playground, used where a page has no picture yet and in empty states. */
export function Playground({ kinds = ["blocks", "teddy", "car"], className = "" }: { kinds?: ArtKind[]; className?: string }) {
  return (
    <div className={`relative flex items-end justify-center overflow-hidden bg-sky ${className}`} aria-hidden="true">
      <Landscape className="absolute inset-0 size-full" />
      {kinds.map((kind, i) => <Art key={kind} kind={kind} className={`relative mb-[4%] w-[30%] max-w-56 ${i === 1 ? "z-10 w-[38%] max-w-72" : ""}`} />)}
    </div>
  );
}
