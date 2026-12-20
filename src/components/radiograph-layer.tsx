"use client";

import { useId } from "react";
import type { TreatedCaseVariant } from "@/lib/treated-cases";

export type RadiographStage = "before" | "after";

function KneeArtwork({
  gradId,
  stage,
  isRevision,
}: {
  gradId: string;
  stage: RadiographStage;
  isRevision: boolean;
}) {
  if (stage === "before") {
    return (
      <g transform="translate(240 160)">
        {/* Distal femur (arthritic / narrowed joint) */}
        <path
          d="M-38,-160 L-30,-42 C-40,-18 -50,-2 -46,14 C-34,22 -14,18 0,15 C14,18 34,22 46,14 C50,-2 40,-18 30,-42 L38,-160 Z"
          fill={`url(#${gradId}-bone)`}
        />
        {/* Proximal tibia */}
        <path
          d="M-44,24 C-26,18 26,18 44,24 C48,44 33,56 30,78 L36,160 L-36,160 L-30,78 C-33,56 -48,44 -44,24 Z"
          fill={`url(#${gradId}-bone)`}
        />
        {/* Collapsed joint space & subchondral sclerosis */}
        <path
          d="M-40,19 Q0,24 40,19"
          stroke="#060e18"
          strokeWidth="5"
          fill="none"
        />
        <path
          d="M-48,10 Q-54,18 -46,24 M48,10 Q54,18 46,24"
          stroke="#dbeafe"
          strokeOpacity="0.45"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {isRevision && (
          <>
            {/* Loosened older implant shadow */}
            <path
              d="M-36,-28 C-40,-6 -34,8 -20,12 L20,12 C34,8 40,-6 36,-28 Z"
              fill={`url(#${gradId}-metal)`}
              fillOpacity="0.5"
              transform="rotate(-4)"
            />
            <rect
              x="-34"
              y="22"
              width="68"
              height="10"
              rx="2"
              fill={`url(#${gradId}-metal)`}
              fillOpacity="0.5"
              transform="rotate(3)"
            />
          </>
        )}
      </g>
    );
  }

  return (
    <g transform="translate(240 160)">
      {/* Prepared femur & tibia */}
      <path
        d="M-38,-160 L-30,-46 L30,-46 L38,-160 Z"
        fill={`url(#${gradId}-bone)`}
      />
      <path
        d="M-36,52 L-30,78 L-36,160 L36,160 L30,78 L36,52 Z"
        fill={`url(#${gradId}-bone)`}
      />
      {isRevision && (
        <>
          <rect
            x="-10"
            y="-138"
            width="20"
            height="94"
            rx="7"
            fill={`url(#${gradId}-metal)`}
          />
          <rect
            x="-9"
            y="60"
            width="18"
            height="84"
            rx="6"
            fill={`url(#${gradId}-metal)`}
          />
        </>
      )}
      {/* Femoral implant component */}
      <path
        d="M-46,-46 C-50,-14 -46,11 -28,16 C-11,19 -4,8 0,8 C4,8 11,19 28,16 C46,11 50,-14 46,-46 C30,-38 -30,-38 -46,-46 Z"
        fill={`url(#${gradId}-metal)`}
      />
      {/* Polyethylene tibial insert */}
      <rect
        x="-40"
        y="19"
        width="80"
        height="9"
        rx="3"
        fill="#94a3b8"
        fillOpacity="0.45"
      />
      {/* Tibial baseplate & keel */}
      <path
        d="M-46,30 L46,30 L42,43 L13,43 L9,78 L-9,78 L-13,43 L-42,43 Z"
        fill={`url(#${gradId}-metal)`}
      />
    </g>
  );
}

function HipArtwork({
  gradId,
  stage,
  isFracture,
}: {
  gradId: string;
  stage: RadiographStage;
  isFracture: boolean;
}) {
  return (
    <g transform="translate(240 160)">
      {/* Pelvis & acetabulum */}
      <path
        d="M-104,-130 C-66,-116 -24,-78 -14,-34 C-6,-4 -22,24 -50,30 C-82,36 -114,6 -114,-34 C-114,-68 -118,-102 -104,-130 Z"
        fill={`url(#${gradId}-bone)`}
        fillOpacity="0.72"
      />
      {stage === "before" ? (
        <>
          {/* Arthritic / collapsed femoral head & shaft */}
          <circle cx="-28" cy="-12" r="30" fill={`url(#${gradId}-bone)`} />
          <path
            d="M-16,8 C14,22 38,48 44,80 L56,160 L10,160 L-2,68 C-8,46 -22,30 -40,16 Z"
            fill={`url(#${gradId}-bone)`}
          />
          {isFracture ? (
            <path
              d="M-12,14 L24,36 M-4,24 L16,12"
              stroke="#060e18"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M-54,-34 A32,32 0 0,1 -6,-34"
              stroke="#060e18"
              strokeWidth="4"
              fill="none"
            />
          )}
        </>
      ) : (
        <>
          {/* Femoral bone envelope */}
          <path
            d="M16,24 L48,58 L56,160 L6,160 L-6,62 Z"
            fill={`url(#${gradId}-bone)`}
            fillOpacity="0.78"
          />
          {/* Acetabular cup & screws */}
          <path
            d="M-60,-40 A38,38 0 0,1 2,-40 L-16,-12 Z"
            fill={`url(#${gradId}-metal)`}
            fillOpacity="0.95"
          />
          {/* Prosthetic femoral head */}
          <circle cx="-24" cy="-20" r="23" fill={`url(#${gradId}-metal)`} />
          {/* Prosthetic neck & stem */}
          <path
            d="M-12,-8 L14,18 L34,34 L38,148 L18,148 L4,44 L-24,8 Z"
            fill={`url(#${gradId}-metal)`}
          />
        </>
      )}
    </g>
  );
}

function AclArtwork({
  gradId,
  stage,
}: {
  gradId: string;
  stage: RadiographStage;
}) {
  return (
    <g transform="translate(240 160)">
      <path
        d="M-38,-160 L-33,-42 C-42,-14 -48,9 -31,17 C-11,21 -5,9 0,9 C5,9 11,21 31,17 C48,9 42,-14 33,-42 L38,-160 Z"
        fill={`url(#${gradId}-bone)`}
      />
      <path
        d="M-44,28 C-25,22 25,22 44,28 L36,160 L-36,160 Z"
        fill={`url(#${gradId}-bone)`}
      />
      {stage === "before" ? (
        <path
          d="M-8,-6 L6,26"
          stroke="#ef4444"
          strokeOpacity="0.4"
          strokeWidth="3"
          strokeDasharray="4 4"
        />
      ) : (
        <>
          {/* Femoral endobutton */}
          <rect
            x="-36"
            y="-48"
            width="16"
            height="6"
            rx="2"
            transform="rotate(-38 -28 -45)"
            fill={`url(#${gradId}-metal)`}
          />
          {/* Graft tunnel & tibial interference screw */}
          <line
            x1="-22"
            y1="-36"
            x2="18"
            y2="52"
            stroke="#e2e8f0"
            strokeOpacity="0.45"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect
            x="16"
            y="44"
            width="10"
            height="54"
            rx="4"
            fill={`url(#${gradId}-metal)`}
          />
          <rect
            x="-22"
            y="52"
            width="46"
            height="7"
            rx="3"
            transform="rotate(-8 0 55)"
            fill={`url(#${gradId}-metal)`}
          />
          <rect
            x="-20"
            y="82"
            width="44"
            height="7"
            rx="3"
            transform="rotate(6 0 85)"
            fill={`url(#${gradId}-metal)`}
          />
        </>
      )}
    </g>
  );
}

function ArthroscopyArtwork({
  gradId,
  stage,
}: {
  gradId: string;
  stage: RadiographStage;
}) {
  return (
    <g transform="translate(240 160)">
      {/* Lateral bent knee */}
      <path
        d="M-76,-134 L-24,-28 C-10,-3 18,16 32,2 C40,-8 26,-34 12,-50 L-34,-146 Z"
        fill={`url(#${gradId}-bone)`}
      />
      <path
        d="M-16,32 C6,22 36,30 34,50 L-10,156 L-52,146 L-16,58 Z"
        fill={`url(#${gradId}-bone)`}
      />
      <ellipse
        cx="40"
        cy="-10"
        rx="12"
        ry="19"
        transform="rotate(-15 40 -10)"
        fill={`url(#${gradId}-bone)`}
      />
      {stage === "before" ? (
        <>
          {/* Loose bodies / joint effusion shadow */}
          <circle cx="8" cy="18" r="6" fill="#dbeafe" fillOpacity="0.65" />
          <circle cx="-6" cy="24" r="4.5" fill="#dbeafe" fillOpacity="0.55" />
          <ellipse
            cx="14"
            cy="12"
            rx="22"
            ry="10"
            fill="#60a5fa"
            fillOpacity="0.16"
          />
        </>
      ) : (
        <>
          {/* Clean decompressed joint space + subtle portal clarity */}
          <path
            d="M-12,24 Q14,18 32,24"
            stroke="#93c5fd"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            fill="none"
          />
        </>
      )}
    </g>
  );
}

const viewCaptionByVariant: Record<TreatedCaseVariant, { side: string; view: string }> = {
  "knee-replacement": { side: "R", view: "KNEE A/P VIEW" },
  "hip-replacement": { side: "L", view: "PELVIS A/P VIEW" },
  "revision-knee": { side: "L", view: "KNEE REVISION A/P" },
  "acl-reconstruction": { side: "R", view: "KNEE A/P VIEW" },
  "knee-arthroscopy": { side: "L", view: "KNEE LAT VIEW" },
  "complex-joint": { side: "L", view: "PELVIS / HIP A/P" },
};

export default function RadiographLayer({
  variant,
  stage,
}: {
  variant: TreatedCaseVariant;
  stage: RadiographStage;
}) {
  const gradId = useId();
  const caption = viewCaptionByVariant[variant];
  const isAfter = stage === "after";

  return (
    <svg
      viewBox="0 0 480 320"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${gradId}-bg`} cx="50%" cy="50%" r="72%">
          <stop offset="0%" stopColor={isAfter ? "#223955" : "#1a2b40"} />
          <stop offset="65%" stopColor={isAfter ? "#0f1e30" : "#0c1724"} />
          <stop offset="100%" stopColor="#050a11" />
        </radialGradient>
        <linearGradient id={`${gradId}-bone`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b8cde0" stopOpacity="0.68" />
          <stop offset="50%" stopColor="#e0efff" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#94b0ca" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id={`${gradId}-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>

      <rect width="480" height="320" fill={`url(#${gradId}-bg)`} />

      {/* Soft radiographic illumination halo */}
      <circle
        cx="240"
        cy="160"
        r="138"
        fill="#4185c8"
        fillOpacity={isAfter ? "0.1" : "0.06"}
      />

      {(variant === "knee-replacement" || variant === "revision-knee") && (
        <KneeArtwork
          gradId={gradId}
          stage={stage}
          isRevision={variant === "revision-knee"}
        />
      )}

      {(variant === "hip-replacement" || variant === "complex-joint") && (
        <HipArtwork
          gradId={gradId}
          stage={stage}
          isFracture={variant === "complex-joint"}
        />
      )}

      {variant === "acl-reconstruction" && (
        <AclArtwork gradId={gradId} stage={stage} />
      )}

      {variant === "knee-arthroscopy" && (
        <ArthroscopyArtwork gradId={gradId} stage={stage} />
      )}

      {/* Authentic subtle X-ray orientation markers */}
      <text
        x="22"
        y="296"
        fill="#e2e8f0"
        fillOpacity="0.68"
        fontSize="16"
        fontWeight="700"
        fontFamily="monospace"
      >
        {caption.side}
      </text>
      <text
        x="240"
        y="302"
        textAnchor="middle"
        fill="#cbd5e1"
        fillOpacity="0.55"
        fontSize="10"
        letterSpacing="1.2"
        fontFamily="monospace"
      >
        {caption.view}
      </text>
    </svg>
  );
}
