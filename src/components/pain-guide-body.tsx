"use client";

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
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
      { kind: "ellipse", cx: 115, cy: 128, rx: 20, ry: 16 },
      { kind: "ellipse", cx: 185, cy: 128, rx: 20, ry: 16 },
    ],
    waistBack: [{ kind: "rect", x: 108, y: 198, width: 84, height: 44 }],
    hip: [{ kind: "rect", x: 104, y: 242, width: 92, height: 50 }],
    hand: [
      { kind: "ellipse", cx: 91, cy: 270, rx: 16, ry: 22 },
      { kind: "ellipse", cx: 209, cy: 270, rx: 16, ry: 22 },
    ],
    knee: [
      { kind: "ellipse", cx: 128, cy: 420, rx: 19, ry: 24 },
      { kind: "ellipse", cx: 173, cy: 420, rx: 19, ry: 24 },
    ],
    ankleFoot: [
      { kind: "ellipse", cx: 127, cy: 552, rx: 28, ry: 22 },
      { kind: "ellipse", cx: 173, cy: 552, rx: 28, ry: 22 },
    ],
  },
  back: {
    shoulder: [
      { kind: "ellipse", cx: 115, cy: 128, rx: 20, ry: 16 },
      { kind: "ellipse", cx: 185, cy: 128, rx: 20, ry: 16 },
    ],
    waistBack: [{ kind: "rect", x: 108, y: 186, width: 84, height: 56 }],
    hip: [{ kind: "rect", x: 104, y: 240, width: 92, height: 52 }],
    hand: [
      { kind: "ellipse", cx: 91, cy: 270, rx: 16, ry: 22 },
      { kind: "ellipse", cx: 209, cy: 270, rx: 16, ry: 22 },
    ],
    knee: [
      { kind: "ellipse", cx: 128, cy: 420, rx: 19, ry: 24 },
      { kind: "ellipse", cx: 173, cy: 420, rx: 19, ry: 24 },
    ],
    ankleFoot: [
      { kind: "ellipse", cx: 127, cy: 552, rx: 28, ry: 22 },
      { kind: "ellipse", cx: 173, cy: 552, rx: 28, ry: 22 },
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
  shoulder: { x: 115, y: 128 },
  waistBack: { x: 150, y: 220 },
  hip: { x: 150, y: 268 },
  hand: { x: 91, y: 270 },
  knee: { x: 128, y: 420 },
  ankleFoot: { x: 127, y: 552 },
};

/* Pseudo-3D tuning: the figure is extruded from stacked planes so it can
   spin a full 360 degrees, and clicks are un-projected through the
   perspective onto the facing surface plane. */
const VB_W = 300;
const VB_H = 640;
const SURFACE = 14;
const PERSPECTIVE = 1000;
const ROTATE_PER_PX = 0.45;
const DRAG_THRESHOLD = 5;
const LAYER_OFFSETS = [-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14];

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
  const eye = "#2B211C";
  const mouth = "#B4664B";
  const cheek = "#F19A7E";
  const shirt = "#DBEAFE";
  const shirtTrim = "#93C5FD";
  const shorts = "#475569";
  const shoe = "#F8FAFC";
  const shoeTrim = "#CBD5E1";
  const back = view === "back";
  return (
    <g>
      <ellipse cx="150" cy="598" rx="80" ry="12" fill="#0f172a" opacity="0.07" />

      {/* legs */}
      <path
        d="M129 292 L128 425 L127 545"
        fill="none"
        stroke={skin}
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M171 292 L172 425 L173 545"
        fill="none"
        stroke={skin}
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* shoes */}
      <rect x="102" y="540" width="50" height="28" rx="13" fill={shoe} stroke={shoeTrim} strokeWidth="2" />
      <rect x="148" y="540" width="50" height="28" rx="13" fill={shoe} stroke={shoeTrim} strokeWidth="2" />

      {/* arms + hands */}
      <path
        d="M116 132 L98 200 L91 262"
        fill="none"
        stroke={skin}
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M184 132 L202 200 L209 262"
        fill="none"
        stroke={skin}
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="91" cy="270" r="12.5" fill={skin} />
      <circle cx="209" cy="270" r="12.5" fill={skin} />

      {/* neck */}
      <rect x="139" y="92" width="22" height="28" rx="8" fill={skinDark} />

      {/* ears */}
      <circle cx="117" cy="66" r="7" fill={skin} />
      <circle cx="183" cy="66" r="7" fill={skin} />

      {/* head */}
      {back ? (
        <circle cx="150" cy="58" r="34" fill={hair} />
      ) : (
        <>
          <circle cx="150" cy="52" r="35" fill={hair} />
          <circle cx="150" cy="64" r="31" fill={skin} />
        </>
      )}

      {/* face */}
      {back ? null : (
        <>
          <path d="M130 56 Q137 52 144 55" fill="none" stroke={hair} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M156 55 Q163 52 170 56" fill="none" stroke={hair} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="137" cy="63" r="3" fill={eye} />
          <circle cx="163" cy="63" r="3" fill={eye} />
          <path d="M150 66 Q153 71 149 73" fill="none" stroke={skinDark} strokeWidth="2" strokeLinecap="round" />
          <path d="M139 79 Q150 87 161 79" fill="none" stroke={mouth} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="129" cy="72" r="4.5" fill={cheek} opacity="0.55" />
          <circle cx="171" cy="72" r="4.5" fill={cheek} opacity="0.55" />
        </>
      )}

      {/* shirt */}
      <path d="M106 132 Q150 104 194 132 L191 240 Q150 254 109 240 Z" fill={shirt} />
      <circle cx="118" cy="136" r="15" fill={shirt} />
      <circle cx="182" cy="136" r="15" fill={shirt} />
      {back ? (
        <line x1="150" y1="120" x2="150" y2="236" stroke={shirtTrim} strokeWidth="2" opacity="0.7" />
      ) : (
        <>
          <path d="M137 116 Q150 125 163 116" fill="none" stroke={shirtTrim} strokeWidth="4" strokeLinecap="round" />
          <line x1="150" y1="124" x2="150" y2="236" stroke={shirtTrim} strokeWidth="2" opacity="0.9" />
          <circle cx="150" cy="146" r="2.2" fill={shirtTrim} />
          <circle cx="150" cy="176" r="2.2" fill={shirtTrim} />
          <circle cx="150" cy="206" r="2.2" fill={shirtTrim} />
        </>
      )}

      {/* shorts */}
      <rect x="104" y="236" width="92" height="30" rx="14" fill={shorts} />
      <rect x="106" y="252" width="43" height="62" rx="14" fill={shorts} />
      <rect x="151" y="252" width="43" height="62" rx="14" fill={shorts} />
    </g>
  );
}

function regionClass(key: AreaKey, area: AreaKey | null, hover: AreaKey | null) {
  return `transition-[fill,stroke] duration-150 ${
    area === key
      ? "fill-primary/25 stroke-primary"
      : hover === key
        ? "fill-primary/15 stroke-transparent"
        : "fill-transparent stroke-transparent"
  }`;
}

function RegionOverlays({
  view,
  area,
  hover,
}: {
  view: View;
  area: AreaKey | null;
  hover: AreaKey | null;
}) {
  return (
    <>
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
              className={regionClass(key, area, hover)}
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
              className={regionClass(key, area, hover)}
            />
          ),
        ),
      )}
    </>
  );
}

const BodySvg = memo(function BodySvg({
  view,
  dim,
  withRegions,
  area,
  hover,
}: {
  view: View;
  dim?: boolean;
  withRegions?: boolean;
  area?: AreaKey | null;
  hover?: AreaKey | null;
}) {
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
      style={dim ? { filter: "brightness(0.93)" } : undefined}
    >
      <BodyFigure view={view} />
      {withRegions ? (
        <RegionOverlays view={view} area={area ?? null} hover={hover ?? null} />
      ) : null}
    </svg>
  );
});

const InnerLayer = memo(function InnerLayer({ z }: { z: number }) {
  return (
    <div className="absolute inset-0" style={{ transform: `translateZ(${z}px)` }}>
      <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
        <BodySvg view="front" dim />
      </div>
      <div
        className="absolute inset-0"
        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
      >
        <BodySvg view="back" dim />
      </div>
    </div>
  );
});

const OuterLayer = memo(function OuterLayer({
  area,
  hover,
}: {
  area: AreaKey | null;
  hover: AreaKey | null;
}) {
  return (
    <>
      {[SURFACE, -SURFACE].map((z) => (
        <div key={z} className="absolute inset-0" style={{ transform: `translateZ(${z}px)` }}>
          <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
            <BodySvg view="front" withRegions area={area} hover={hover} />
          </div>
          <div
            className="absolute inset-0"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <BodySvg view="back" withRegions area={area} hover={hover} />
          </div>
        </div>
      ))}
    </>
  );
});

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
  const wrapRef = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState(0);
  const angleRef = useRef(0);
  const [side, setSide] = useState<View>("front");
  const [dragging, setDragging] = useState(false);
  const [hover, setHover] = useState<AreaKey | null>(null);
  const hoverRef = useRef<AreaKey | null>(null);
  const [pinOverride, setPinOverride] = useState<{
    area: AreaKey;
    x: number;
    y: number;
    side: View;
  } | null>(null);
  const [prevArea, setPrevArea] = useState<AreaKey | null>(area);
  const [interacted, setInteracted] = useState(false);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startAngle: number;
    moved: boolean;
  } | null>(null);

  /* Adjust placement when the area changes from outside (wizard chips):
     drop any precise pin from a body click and fall back to the anchor. */
  if (area !== prevArea) {
    setPrevArea(area);
    setPinOverride(null);
  }
  const pin = pinOverride
    ? pinOverride.area === area
      ? pinOverride
      : null
    : area
      ? { x: AREA_ANCHOR[area].x, y: AREA_ANCHOR[area].y, side }
      : null;

  const visibleSide = (a: number): View =>
    Math.cos((a * Math.PI) / 180) >= 0 ? "front" : "back";

  const setAngleBoth = useCallback((next: number) => {
    angleRef.current = next;
    setAngle(next);
    const vis = visibleSide(next);
    setSide((prev) => (vis === prev ? prev : vis));
  }, []);

  /* Idle sway until the first interaction: shows the body can be spun. */
  useEffect(() => {
    if (interacted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setAngleBoth(Math.sin((now - start) * 0.0012) * 15);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [interacted, setAngleBoth]);

  const markInteracted = useCallback(() => setInteracted(true), []);

  /* Un-project a screen click through the perspective onto the surface plane
     the user is looking at, then hit-test it against that view's regions. */
  const pick = useCallback(
    (clientX: number, clientY: number) => {
      const wrap = wrapRef.current;
      if (!wrap) return null;
      const aRad = (angleRef.current * Math.PI) / 180;
      const cosA = Math.cos(aRad);
      if (Math.abs(cosA) < 0.12) return null;
      const side: View = cosA >= 0 ? "front" : "back";
      const z = side === "front" ? SURFACE : -SURFACE;
      const sinA = Math.sin(aRad);
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const k = clientX - cx;
      const den = k * sinA - PERSPECTIVE * cosA;
      if (Math.abs(den) < 1e-6) return null;
      const uLayer =
        (PERSPECTIVE * z * sinA - k * PERSPECTIVE + k * z * cosA) / den;
      const uContent = side === "front" ? uLayer : -uLayer;
      const zp = -uLayer * sinA + z * cosA;
      const v = ((clientY - cy) * (PERSPECTIVE - zp)) / PERSPECTIVE;
      const x = ((cx + uContent - rect.left) / rect.width) * VB_W;
      const y = ((cy + v - rect.top) / rect.height) * VB_H;
      return { hit: hitTest(x, y, side), x, y, side };
    },
    [],
  );

  const hoverAt = useCallback(
    (clientX: number, clientY: number) => {
      const res = pick(clientX, clientY);
      const next = res?.hit ?? null;
      if (next !== hoverRef.current) {
        hoverRef.current = next;
        setHover(next);
      }
    },
    [pick],
  );

  const selectAt = useCallback(
    (clientX: number, clientY: number) => {
      const res = pick(clientX, clientY);
      if (!res?.hit) return;
      setPinOverride({ area: res.hit, x: res.x, y: res.y, side: res.side });
      setPrevArea(res.hit);
      onSelect(res.hit);
    },
    [onSelect, pick],
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    markInteracted();
    if (dragRef.current) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startAngle: angleRef.current,
      moved: false,
    };
    setDragging(true);
    if (e.pointerType === "mouse") e.preventDefault();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d && e.pointerId === d.id) {
      const dx = e.clientX - d.startX;
      if (d.moved || Math.abs(dx) > DRAG_THRESHOLD) {
        d.moved = true;
        setAngleBoth(d.startAngle + dx * ROTATE_PER_PX);
      }
      return;
    }
    if (e.pointerType === "mouse") hoverAt(e.clientX, e.clientY);
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    dragRef.current = null;
    setDragging(false);
    if (!cancelled && !d.moved) selectAt(e.clientX, e.clientY);
  };

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={t.imageAlt}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => onPointerEnd(e, false)}
      onPointerCancel={(e) => onPointerEnd(e, true)}
      onPointerLeave={() => {
        if (!dragRef.current && hoverRef.current !== null) {
          hoverRef.current = null;
          setHover(null);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          markInteracted();
          setAngleBoth(angleRef.current - 20);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          markInteracted();
          setAngleBoth(angleRef.current + 20);
        }
      }}
      className={`relative mx-auto w-full max-w-[300px] touch-pan-y select-none rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ perspective: `${PERSPECTIVE}px`, aspectRatio: `${VB_W} / ${VB_H}` }}
    >
      <div
        className="absolute inset-0"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${angle}deg)`,
        }}
      >
        {LAYER_OFFSETS.filter((z) => Math.abs(z) < SURFACE).map((z) => (
          <InnerLayer key={z} z={z} />
        ))}
        <OuterLayer area={area} hover={hover} />
        {pin ? (
          <div
            className="pointer-events-none absolute"
            style={{
              left: `${(pin.x / VB_W) * 100}%`,
              top: `${(pin.y / VB_H) * 100}%`,
              transform: `translate(-50%, -50%) translateZ(${
                (pin.side === "front" ? 1 : -1) * (SURFACE + 3)
              }px)`,
            }}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 drop-shadow-md">
              <circle cx="12" cy="12" r="9" className="fill-white stroke-primary" strokeWidth="3" />
              <circle cx="12" cy="12" r="3.5" className="fill-primary" />
            </svg>
          </div>
        ) : null}
      </div>

      {/* Drag affordance: fading side arrows + badge, gone after first touch */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 flex items-center transition-opacity duration-500 ${
          interacted ? "opacity-0" : "opacity-100"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drag-hint-arrow-left h-8 w-8 text-primary/70 drop-shadow-sm"
        >
          <path d="m14 6-6 6 6 6" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 flex items-center transition-opacity duration-500 ${
          interacted ? "opacity-0" : "opacity-100"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drag-hint-arrow-right h-8 w-8 text-primary/70 drop-shadow-sm"
        >
          <path d="m10 6 6 6-6 6" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${
          interacted ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-100 bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <path d="M8 3 4 7l4 4" />
            <path d="M4 7h16" />
            <path d="m16 21 4-4-4-4" />
            <path d="M20 17H4" />
          </svg>
          {t.dragBadge}
        </span>
      </div>
    </div>
  );
}
