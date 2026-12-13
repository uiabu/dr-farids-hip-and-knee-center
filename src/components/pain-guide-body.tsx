"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/app/[locale]/dictionaries";

export type AreaKey =
  | "shoulder"
  | "waistBack"
  | "hip"
  | "hand"
  | "knee"
  | "ankleFoot";

type View = "front" | "back";

type RegionShape =
  | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number }
  | { kind: "rect"; x: number; y: number; width: number; height: number };

const REGIONS: Record<View, Record<AreaKey, RegionShape[]>> = {
  front: {
    shoulder: [
      { kind: "ellipse", cx: 118, cy: 104, rx: 20, ry: 14 },
      { kind: "ellipse", cx: 182, cy: 104, rx: 20, ry: 14 },
    ],
    waistBack: [{ kind: "rect", x: 116, y: 208, width: 68, height: 42 }],
    hip: [{ kind: "rect", x: 112, y: 252, width: 76, height: 44 }],
    hand: [
      { kind: "ellipse", cx: 93, cy: 264, rx: 15, ry: 20 },
      { kind: "ellipse", cx: 207, cy: 264, rx: 15, ry: 20 },
    ],
    knee: [
      { kind: "ellipse", cx: 132, cy: 418, rx: 17, ry: 20 },
      { kind: "ellipse", cx: 168, cy: 418, rx: 17, ry: 20 },
    ],
    ankleFoot: [
      { kind: "ellipse", cx: 130, cy: 552, rx: 26, ry: 22 },
      { kind: "ellipse", cx: 170, cy: 552, rx: 26, ry: 22 },
    ],
  },
  back: {
    shoulder: [
      { kind: "ellipse", cx: 118, cy: 104, rx: 20, ry: 14 },
      { kind: "ellipse", cx: 182, cy: 104, rx: 20, ry: 14 },
    ],
    waistBack: [{ kind: "rect", x: 118, y: 196, width: 64, height: 54 }],
    hip: [{ kind: "rect", x: 112, y: 250, width: 76, height: 48 }],
    hand: [
      { kind: "ellipse", cx: 93, cy: 264, rx: 15, ry: 20 },
      { kind: "ellipse", cx: 207, cy: 264, rx: 15, ry: 20 },
    ],
    knee: [
      { kind: "ellipse", cx: 132, cy: 418, rx: 17, ry: 20 },
      { kind: "ellipse", cx: 168, cy: 418, rx: 17, ry: 20 },
    ],
    ankleFoot: [
      { kind: "ellipse", cx: 130, cy: 552, rx: 26, ry: 22 },
      { kind: "ellipse", cx: 170, cy: 552, rx: 26, ry: 22 },
    ],
  },
};

const AREA_ORDER: AreaKey[] = [
  "shoulder",
  "waistBack",
  "hip",
  "hand",
  "knee",
  "ankleFoot",
];

const AREA_ANCHOR: Record<AreaKey, { x: number; y: number }> = {
  shoulder: { x: 118, y: 104 },
  waistBack: { x: 150, y: 226 },
  hip: { x: 150, y: 276 },
  hand: { x: 93, y: 264 },
  knee: { x: 132, y: 418 },
  ankleFoot: { x: 130, y: 552 },
};

function pointInShape(x: number, y: number, s: RegionShape): boolean {
  if (s.kind === "ellipse") {
    const dx = (x - s.cx) / s.rx;
    const dy = (y - s.cy) / s.ry;
    return dx * dx + dy * dy <= 1;
  }
  return (
    x >= s.x && x <= s.x + s.width && y >= s.y && y <= s.y + s.height
  );
}

function hitTest(x: number, y: number, view: View): AreaKey | null {
  for (const key of AREA_ORDER) {
    if (REGIONS[view][key].some((s) => pointInShape(x, y, s))) return key;
  }
  return null;
}

function BodyFigure({ view }: { view: View }) {
  const skin = "#F2BE93";
  const skinDark = "#EAB387";
  const hair = "#3A2E2A";
  const shirt = "#DBEAFE";
  const shirtTrim = "#BFDBFE";
  const shorts = "#475569";
  const shoe = "#F8FAFC";
  const shoeTrim = "#CBD5E1";
  const back = view === "back";
  return (
    <g>
      <ellipse cx="150" cy="596" rx="72" ry="11" fill="#0f172a" opacity="0.07" />
      <rect x="142" y="72" width="16" height="22" rx="6" fill={skinDark} />
      <circle cx="150" cy="52" r="25" fill={skin} />
      <circle cx="125" cy="55" r="5" fill={skin} />
      <circle cx="175" cy="55" r="5" fill={skin} />
      {back ? (
        <circle cx="150" cy="46" r="26" fill={hair} />
      ) : (
        <>
          <circle cx="150" cy="44" r="28" fill={hair} />
          <circle cx="141" cy="50" r="2.6" fill={hair} />
          <circle cx="159" cy="50" r="2.6" fill={hair} />
          <path
            d="M143 61 Q150 67 157 61"
            fill="none"
            stroke={hair}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      <path
        d="M114 122 L98 190 L94 256"
        fill="none"
        stroke={skin}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M186 122 L202 190 L206 256"
        fill="none"
        stroke={skin}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="93" cy="268" r="11" fill={skin} />
      <circle cx="207" cy="268" r="11" fill={skin} />
      <path
        d="M133 284 L132 420 L131 548"
        fill="none"
        stroke={skin}
        strokeWidth="23"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M167 284 L168 420 L169 548"
        fill="none"
        stroke={skin}
        strokeWidth="23"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="110" y="546" width="38" height="24" rx="10" fill={shoe} stroke={shoeTrim} strokeWidth="2" />
      <rect x="152" y="546" width="38" height="24" rx="10" fill={shoe} stroke={shoeTrim} strokeWidth="2" />
      <rect x="111" y="230" width="78" height="30" rx="12" fill={shorts} />
      <rect x="112" y="248" width="37" height="48" rx="12" fill={shorts} />
      <rect x="151" y="248" width="37" height="48" rx="12" fill={shorts} />
      <path d="M112 104 Q150 92 188 104 L185 234 Q150 244 115 234 Z" fill={shirt} />
      <ellipse cx="118" cy="122" rx="13" ry="20" fill={shirt} transform="rotate(-18 118 122)" />
      <ellipse cx="182" cy="122" rx="13" ry="20" fill={shirt} transform="rotate(18 182 122)" />
      {back ? (
        <line x1="150" y1="106" x2="150" y2="228" stroke={shirtTrim} strokeWidth="2" opacity="0.7" />
      ) : (
        <path d="M136 96 Q150 104 164 96" fill="none" stroke={shirtTrim} strokeWidth="4" strokeLinecap="round" />
      )}
    </g>
  );
}

export default function PainGuideBody({
  dict,
  area,
  onSelect,
}: {
  dict: Dictionary;
  area: AreaKey | null;
  onSelect: (area: AreaKey) => void;
}) {
  const t = dict.painGuide;
  const [view, setView] = useState<View>("front");
  const [dragging, setDragging] = useState(false);
  const [hover, setHover] = useState<AreaKey | null>(null);
  const [pin, setPin] = useState<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    if (!draggingRef.current) {
      setPin(area ? AREA_ANCHOR[area] : null);
    }
  }, [area]);

  const toSvgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return null;
    const x = (clientX - ctm.e) / ctm.a;
    const y = (clientY - ctm.f) / ctm.d;
    return { x, y };
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setDragging(true);
    const p = toSvgPoint(e.clientX, e.clientY);
    if (p) setPin(p);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = toSvgPoint(e.clientX, e.clientY);
    if (!p) return;
    if (draggingRef.current) setPin(p);
    setHover(hitTest(p.x, p.y, view));
  };

  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    setHover(null);
    const p = toSvgPoint(e.clientX, e.clientY);
    const hit = p ? hitTest(p.x, p.y, view) : null;
    if (hit) {
      onSelect(hit);
      setPin(p);
    } else {
      setPin(area ? AREA_ANCHOR[area] : null);
    }
  };

  const regionClass = (key: AreaKey) =>
    `pointer-events-none transition-[fill,stroke] duration-150 ${
      area === key
        ? "fill-primary/25 stroke-primary"
        : hover === key
          ? "fill-primary/15 stroke-transparent"
          : "fill-transparent stroke-transparent"
    }`;

  return (
    <div>
      <div className="mx-auto flex w-fit rounded-full border border-primary-100 bg-white p-1 shadow-sm">
        {(["front", "back"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              view === v ? "bg-primary text-white" : "text-zinc-600 hover:text-primary"
            }`}
          >
            {v === "front" ? t.front : t.back}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-4 w-full max-w-[300px] [perspective:800px]">
        <div key={view} className="body-flip">
          <svg
            ref={svgRef}
            viewBox="0 0 300 640"
            role="img"
            aria-label={t.imageAlt}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={() => {
              if (!draggingRef.current) setHover(null);
            }}
            className={`h-auto w-full touch-none select-none ${
              dragging ? "cursor-grabbing" : "cursor-crosshair"
            }`}
          >
            <BodyFigure view={view} />
            {AREA_ORDER.map((key) =>
              REGIONS[view][key].map((s, i) =>
                s.kind === "ellipse" ? (
                  <ellipse
                    key={`${key}-${i}`}
                    cx={s.cx}
                    cy={s.cy}
                    rx={s.rx}
                    ry={s.ry}
                    strokeWidth="2"
                    className={regionClass(key)}
                  />
                ) : (
                  <rect
                    key={`${key}-${i}`}
                    x={s.x}
                    y={s.y}
                    width={s.width}
                    height={s.height}
                    rx="12"
                    strokeWidth="2"
                    className={regionClass(key)}
                  />
                ),
              ),
            )}
            {pin ? (
              <g transform={`translate(${pin.x} ${pin.y})`} className="pointer-events-none">
                {dragging ? <circle r="22" className="fill-primary opacity-15" /> : null}
                <circle r="12" className="fill-white stroke-primary" strokeWidth="3" />
                <circle r="4.5" className="fill-primary" />
              </g>
            ) : null}
          </svg>
        </div>
      </div>
    </div>
  );
}
