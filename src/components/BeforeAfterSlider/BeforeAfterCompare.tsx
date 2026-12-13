"use client";

import { useRef, useState, useCallback } from "react";
import Image, { type StaticImageData } from "next/image";

interface BeforeAfterCompareProps {
  before: StaticImageData;
  after: StaticImageData;
  beforeLabel: string;
  afterLabel: string;
  carName: string;
}

export default function BeforeAfterCompare({
  before,
  after,
  beforeLabel,
  afterLabel,
  carName,
}: BeforeAfterCompareProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, Number(x.toFixed(1)))));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    try {
      containerRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      if (containerRef.current?.hasPointerCapture(e.pointerId)) {
        containerRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((prev) => Math.min(100, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(100);
    }
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label={`${carName}: ${beforeLabel} / ${afterLabel}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="group relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden select-none touch-none cursor-ew-resize bg-black border border-onyx-border shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-onyx-icon"
    >
      {/* After (base layer) */}
      <Image
        src={after}
        alt={`${carName} - ${afterLabel}`}
        fill
        sizes="(max-width: 768px) calc(100vw - 2rem), 580px"
        className="object-cover pointer-events-none"
        draggable={false}
      />

      {/* Before (clipped layer) */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before}
          alt={`${carName} - ${beforeLabel}`}
          fill
          sizes="(max-width: 768px) calc(100vw - 2rem), 580px"
          className="object-cover"
          draggable={false}
        />
      </div>

      {/* Bottom depth gradient */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />

      {/* Always high-contrast labels on dark pills */}
      <span className="absolute top-3.5 left-3.5 z-20 px-3 py-1 rounded-full bg-[#080A0D]/80 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold tracking-wider uppercase pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute top-3.5 right-3.5 z-20 px-3 py-1 rounded-full bg-[#080A0D]/80 backdrop-blur-md border border-cyan-400/35 text-cyan-200 text-[11px] font-semibold tracking-wider uppercase pointer-events-none">
        {afterLabel}
      </span>

      {/* Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.75)] z-20 pointer-events-none"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      />

      {/* Handle */}
      <div
        className={`absolute top-1/2 z-20 w-11 h-11 rounded-full bg-onyx-icon border-2 border-[#080A0D] shadow-[0_6px_24px_rgba(34,211,238,0.55)] flex items-center justify-center pointer-events-none transition-transform duration-150 ${
          dragging ? "scale-110" : "group-hover:scale-105"
        }`}
        style={{ left: `${pos}%`, transform: "translate(-50%, -50%)" }}
      >
        <svg
          width="18"
          height="12"
          viewBox="0 0 18 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 1L1 6l4 5M13 1l4 5-4 5"
            stroke="#06272E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
