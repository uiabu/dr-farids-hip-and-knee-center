"use client";

import { memo, useCallback, useRef, useState } from "react";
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

/* Pseudo-3D tuning: the figure is extruded from stacked planes so it can
   spin a full 360 degrees, and clicks are un-projected through the
   perspective onto the facing surface plane. */
const VB_W = 300;
const VB_H = 640;
const SURFACE = 14;
const PERSPECTIVE = 1000;
const ROTATE_PER_PX = 0.45;
const DRAG_THRESHOLD = 5;
const MONO = "#DCA87E";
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

function BodyFigure({ view, mono }: { view: View; mono?: string }) {
  const skin = mono ?? "#F2BE93";
  const skinDark = mono ?? "#EAB387";
  const hair = mono ?? "#3A2E2A";
  const shirt = mono ?? "#DBEAFE";
  const shirtTrim = mono ?? "#BFDBFE";
  const shorts = mono ?? "#475569";
  const shoe = mono ?? "#F8FAFC";
  const shoeTrim = mono ?? "#CBD5E1";
  const back = view === "back";
  return (
    <g>
      {mono ? null : (
        <ellipse cx="150" cy="596" rx="72" ry="11" fill="#0f172a" opacity="0.07" />
      )}
      <rect x="142" y="72" width="16" height="22" rx="6" fill={skinDark} />
      <circle cx="150" cy="52" r="25" fill={skin} />
      <circle cx="125" cy="55" r="5" fill={skin} />
      <circle cx="175" cy="55" r="5" fill={skin} />
      {back ? (
        <circle cx="150" cy="46" r="26" fill={hair} />
      ) : (
        <>
          <circle cx="150" cy="44" r="28" fill={hair} />
          {mono ? null : (
            <>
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

const FullFace = memo(function FullFace({
  view,
  area,
  hover,
}: {
  view: View;
  area: AreaKey | null;
  hover: AreaKey | null;
}) {
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      aria-hidden="true"
      className="pointer-events-none h-full w-full select-none"
    >
      <BodyFigure view={view} />
      <RegionOverlays view={view} area={area} hover={hover} />
    </svg>
  );
});

const MonoFace = (
  <svg
    viewBox={`0 0 ${VB_W} ${VB_H}`}
    aria-hidden="true"
    className="pointer-events-none h-full w-full select-none"
  >
    <BodyFigure view="front" mono={MONO} />
  </svg>
);

const InnerLayer = memo(function InnerLayer({ z }: { z: number }) {
  return (
    <div className="absolute inset-0" style={{ transform: `translateZ(${z}px)` }}>
      <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
        {MonoFace}
      </div>
      <div
        className="absolute inset-0"
        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
      >
        {MonoFace}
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
            <FullFace view="front" area={area} hover={hover} />
          </div>
          <div
            className="absolute inset-0"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <FullFace view="back" area={area} hover={hover} />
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
          setAngleBoth(angleRef.current - 20);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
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
    </div>
  );
}
