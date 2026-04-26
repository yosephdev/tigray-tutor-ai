"use client";

import React from "react";

interface ProgressTrackerProps {
  /** 0–100 */
  percentage: number;
  size?: number;
  strokeWidth?: number;
  /** Small text below percentage */
  label?: string;
  /** Override the colour of the progress arc */
  color?: string;
  /** Show percentage number in the centre */
  showValue?: boolean;
  className?: string;
}

/**
 * Circular SVG progress indicator.
 * Fully accessible, dark-mode aware, SSR-safe (no window references).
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
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  // Choose arc colour based on progress if no override given
  const arcColor =
    color ??
    (clamped === 100
      ? "#22c55e" // green-500
      : clamped >= 60
      ? "#6366f1" // indigo-500
      : clamped >= 30
      ? "#f59e0b" // amber-500
      : "#e5e7eb"); // gray-200

  const fontSize = size < 56 ? size * 0.22 : size * 0.2;
  const labelSize = size < 56 ? size * 0.14 : size * 0.13;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div
      className={`inline-flex flex-col items-center ${className}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ? `${label}: ${clamped}%` : `Progress: ${clamped}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          strokeWidth={strokeWidth}
          className="stroke-gray-100 dark:stroke-gray-800"
          fill="none"
        />
        {/* Progress arc */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={arcColor}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />

        {/* Centre text */}
        {showValue && (
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={fontSize}
            fontWeight="700"
            fill={arcColor}
          >
            {clamped}%
          </text>
        )}
      </svg>

      {label && (
        <span
          className="text-gray-500 dark:text-gray-400 font-medium text-center leading-tight"
          style={{ fontSize: labelSize, marginTop: size * 0.06 }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
