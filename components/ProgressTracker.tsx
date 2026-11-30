"use client";

import React from "react";

interface ProgressTrackerProps {
  /** 0–100 */
  percentage: number;
  /** Diameter of the SVG circle in px (default 80) */
  size?: number;
  /** Arc stroke width in px (default 8) */
  strokeWidth?: number;
  /** Small label rendered below the ring */
  label?: string;
  /** Override the arc colour (any valid CSS colour string) */
  color?: string;
  /** Show the numeric percentage in the centre (default true) */
  showValue?: boolean;
  className?: string;
}

/**
 * Circular SVG progress ring.
 *
 * - Auto-colours by threshold: green (100%), indigo (≥60%), amber (≥30%), light-grey (<30%)
 * - Accessible: role="progressbar" with aria attributes
 * - SSR-safe: no window references
 * - Dark-mode friendly: track ring uses CSS currentColor for the background circle
 */
export default function ProgressTracker({
  percentage,
  size = 80,
  strokeWidth = 8,
  label,
  color,
  showValue = true,
  className = "",
}: ProgressTrackerProps) {
  const clamped      = Math.max(0, Math.min(100, percentage));
  const radius       = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset   = circumference - (clamped / 100) * circumference;
  const cx = size / 2;
  const cy = size / 2;

  // Colour logic
  const arcColor =
    color ??
    (clamped === 100
      ? "#22c55e"   // green-500
      : clamped >= 60
      ? "#6366f1"   // emerald-500
      : clamped >= 30
      ? "#f59e0b"   // amber-500
      : "#d1d5db"); // gray-300

  // Font sizes scale with ring size, with min/max guards
  const valueFontSize = Math.max(10, Math.min(size * 0.21, 22));
  const labelFontSize = Math.max(9,  Math.min(size * 0.13, 13));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ? `${label}: ${clamped}%` : `Progress: ${clamped}%`}
      className={`inline-flex flex-col items-center ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        aria-hidden="true"
      >
        {/* Background track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          strokeWidth={strokeWidth}
          className="stroke-gray-100 dark:stroke-gray-800"
          fill="none"
        />

        {/* Progress arc — only render if there's progress to show */}
        {clamped > 0 && (
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            strokeWidth={strokeWidth}
            stroke={arcColor}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.4,0,0.2,1)" }}
          />
        )}

        {/* Centre value */}
        {showValue && (
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={valueFontSize}
            fontWeight="700"
            fill={arcColor}
          >
            {clamped}%
          </text>
        )}
      </svg>

      {/* Label below ring */}
      {label && (
        <span
          className="text-gray-500 dark:text-gray-400 font-medium text-center mt-1 leading-tight select-none"
          style={{ fontSize: labelFontSize }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
