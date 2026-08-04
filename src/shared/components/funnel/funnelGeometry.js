// Geometry + percentage helpers for the call funnel.
// Kept separate from the component so the math/percentage logic is reusable
// and testable independent of rendering.

import {
  PhoneCall,
  PhoneForwarded,
  PhoneIncoming,
  ThumbsUp,
} from "lucide-react";

// Canonical funnel stages shared across pages. `key` is read off the data
// object for the count row; percentages come from computeFunnelPcts.
export const DEFAULT_FUNNEL_STEPS = [
  {
    key: "total_calls",
    label: "Total Calls",
    icon: PhoneCall,
    color: "#1d4ed8",
    iconColor: "#93c5fd",
  },
  {
    key: "answered_calls",
    label: "Answered",
    icon: PhoneForwarded,
    color: "#2563eb",
    iconColor: "#bfdbfe",
  },
  {
    key: "engaged_calls",
    label: "Engaged",
    icon: PhoneIncoming,
    color: "#3b82f6",
    iconColor: "#bfdbfe",
  },
  {
    key: "successful_calls",
    label: "Successful",
    icon: ThumbsUp,
    color: "#60a5fa",
    iconColor: "#dbeafe",
  },
];

export const SVG_H = 300;
export const SVG_W = 1000;
export const CENTER_Y = SVG_H / 2;
export const MIN_BAND = 4;
// reserve ~28px top+bottom so the full (100%) band isn't edge-to-edge
export const BAND_MAX_H = SVG_H - 56;

// Percentage of a stage's count relative to total calls (0 total -> 0%)
const rate = (count, total) =>
  total > 0 ? (Number(count ?? 0) / total) * 100 : 0;

// Map a call-stats data object to the 4 funnel percentages.
// First step is always 100%; the rest are each stage's count over total calls.
export const computeFunnelPcts = (data) => {
  if (!data) return [100, 0, 0, 0];
  const total = Number(data.total_calls ?? 0);
  return [
    100,
    rate(data.answered_calls, total),
    rate(data.engaged_calls, total),
    rate(data.successful_calls, total),
  ];
};

// 5 boundary heights for the 4 column gaps (0,250,500,750,1000)
export const getBoundaryHeights = (pcts) => [
  BAND_MAX_H,
  Math.max(MIN_BAND, (pcts[1] / 100) * BAND_MAX_H),
  Math.max(MIN_BAND, (pcts[2] / 100) * BAND_MAX_H),
  Math.max(MIN_BAND, (pcts[3] / 100) * BAND_MAX_H),
  Math.max(MIN_BAND, (pcts[3] / 100) * BAND_MAX_H),
];

// Bezier S-curve path between two vertical boundaries
export const wavePath = (x0, x1, h0, h1, expand = 0) => {
  const mx = (x0 + x1) / 2;
  const t0 = CENTER_Y - h0 / 2 - expand;
  const t1 = CENTER_Y - h1 / 2 - expand;
  const b0 = CENTER_Y + h0 / 2 + expand;
  const b1 = CENTER_Y + h1 / 2 + expand;
  return `M${x0} ${t0} C${mx} ${t0},${mx} ${t1},${x1} ${t1} L${x1} ${b1} C${mx} ${b1},${mx} ${b0},${x0} ${b0} Z`;
};

export const formatFunnelNumber = (n) =>
  n == null ? "-" : Number(n).toLocaleString();
