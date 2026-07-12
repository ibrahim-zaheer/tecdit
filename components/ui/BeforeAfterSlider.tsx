"use client";

import { useState } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  id: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  niche: string;
  title: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeCaption,
  afterCaption,
  niche,
  title,
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [imgError, setImgError] = useState(false);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  // Mock CSS website for the BEFORE state (outdated, cluttered, poor typography, red alert colors)
  const renderBeforeMock = () => (
    <div className="relative w-full h-full bg-[#f3f3f0] text-slate-800 p-6 flex flex-col font-serif select-none overflow-hidden border border-red-200">
      {/* Mock Browser Header */}
      <div className="flex items-center gap-1.5 border-b border-stone-300 pb-3 mb-4 text-xs font-sans text-stone-500">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
        <div className="ml-4 bg-stone-200/60 px-2 py-0.5 rounded text-[10px] w-48 truncate">
          http://www.old-{niche.toLowerCase().replace(/[^a-z]/g, "")}-firm.com
        </div>
        <div className="ml-auto text-red-500 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-200 animate-pulse text-[9px]">
          Slow Loading (7.4s)
        </div>
      </div>

      {/* Outdated Cluttered Hero */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[10px] font-sans tracking-wide uppercase text-red-600 bg-red-100/50 px-2 py-0.5 rounded w-max mb-2">
            ⚠️ Outdated Design
          </div>
          <h3 className="text-xl md:text-2xl font-bold leading-tight text-[#3b3a36] font-serif">
            Welcome to Our Law & Practice Office Website
          </h3>
          <p className="text-xs text-stone-600 mt-2 line-clamp-3 leading-relaxed">
            Established in 1998, we offer comprehensive services, general practice counseling, legal documents processing, and various other consultations for clients locally. Please browse our subpages or read our 50-paragraph history.
          </p>
        </div>

        {/* Cluttered sidebar/details */}
        <div className="grid grid-cols-2 gap-2 my-4">
          <div className="bg-stone-200 p-2 rounded text-[10px] border border-stone-300 font-sans">
            <span className="font-bold">NEWS UPDATE:</span> We moved offices back in 2016. Read our newsletter.
          </div>
          <div className="bg-stone-200 p-2 rounded text-[10px] border border-stone-300 font-sans">
            <span className="font-bold">HOURS:</span> Mon-Fri: 9-5 (Maybe, call first). Closed on major holidays.
          </div>
        </div>

        {/* Hidden button & outdated footer */}
        <div className="flex items-center justify-between border-t border-stone-300 pt-3">
          <button className="bg-stone-500 text-white font-sans text-[10px] px-3 py-1.5 rounded cursor-not-allowed">
            Submit Document Request Form &gt;&gt;
          </button>
          <span className="text-[9px] text-stone-500 font-sans">
            © 2012 Web Design Co.
          </span>
        </div>
      </div>
    </div>
  );

  // Mock CSS website for the AFTER state (modern, clean, navy/teal palette, fast, conversion-driven)
  const renderAfterMock = () => (
    <div className="relative w-full h-full bg-slate-900 text-slate-100 p-6 flex flex-col font-sans select-none overflow-hidden border border-teal-500">
      {/* Mock Browser Header */}
      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-3 mb-4 text-xs text-slate-400">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
        <div className="ml-4 bg-slate-800 px-3 py-0.5 rounded text-[10px] w-48 text-teal-400 flex items-center gap-1 truncate">
          🔒 https://{title.toLowerCase().replace(/[^a-z]/g, "")}.com
        </div>
        <div className="ml-auto text-teal-400 font-bold bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800/50 text-[10px] flex items-center gap-1">
          ⚡ Fast (0.8s)
        </div>
      </div>

      {/* Modern High-Converting Hero */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-1 text-[9px] font-semibold tracking-wider uppercase text-teal-400 bg-teal-950/80 px-2.5 py-0.5 rounded-full mb-3 border border-teal-900">
            <span>✨ TECDIT Redesign</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold leading-tight font-heading text-white">
            Credible Representation. <span className="text-teal-400">Proven Results.</span>
          </h3>
          <p className="text-xs text-slate-300 mt-2 max-w-sm leading-relaxed">
            We build ironclad cases for your commercial legal needs. Get response in 24 hours and a clear roadmap.
          </p>
        </div>

        {/* Visual trust factors */}
        <div className="grid grid-cols-3 gap-2.5 my-3">
          <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700/50 text-center">
            <div className="text-xs font-bold text-teal-400">100%</div>
            <div className="text-[8px] text-slate-400">Transparency</div>
          </div>
          <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700/50 text-center">
            <div className="text-xs font-bold text-teal-400">24hr</div>
            <div className="text-[8px] text-slate-400">Response</div>
          </div>
          <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700/50 text-center">
            <div className="text-xs font-bold text-teal-400">Zero</div>
            <div className="text-[8px] text-slate-400">Hidden Fees</div>
          </div>
        </div>

        {/* Clean actionable buttons & modern layout footer */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <div className="bg-teal-600 text-white font-bold text-[9px] px-3.5 py-2 rounded-lg hover:bg-teal-700 shadow-lg shadow-teal-500/10">
            Book a Free Call
          </div>
          <span className="text-[9px] text-slate-400">
            Local Support you can trust.
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full flex flex-col">
      {/* Interactive Slider Area */}
      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 select-none">
        
        {/* BEFORE LAYER (Standard/Bottom layer) */}
        <div className="absolute inset-0 w-full h-full z-10">
          {beforeImage && !imgError ? (
            <div className="relative w-full h-full bg-slate-100">
              <Image
                src={beforeImage}
                alt={`${title} - Before`}
                fill
                sizes="(max-w-md) 100vw, 500px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
              <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md z-20">
                BEFORE
              </div>
            </div>
          ) : (
            <>
              {renderBeforeMock()}
              <div className="absolute bottom-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md z-30">
                BEFORE
              </div>
            </>
          )}
        </div>

        {/* AFTER LAYER (Top layer, clipped dynamically) */}
        <div
          className="absolute inset-0 w-full h-full z-20 overflow-hidden"
          style={{
            clipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)`,
          }}
        >
          {afterImage && !imgError ? (
            <div className="relative w-full h-full bg-slate-900">
              <Image
                src={afterImage}
                alt={`${title} - After`}
                fill
                sizes="(max-w-md) 100vw, 500px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
              <div className="absolute top-4 right-4 bg-teal-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md z-20">
                AFTER REDESIGN
              </div>
            </div>
          ) : (
            <>
              {renderAfterMock()}
              <div className="absolute bottom-4 right-4 bg-teal-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md z-30">
                AFTER REDESIGN
              </div>
            </>
          )}
        </div>

        {/* SLIDER LINE & HANDLE */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-30 shadow-md pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-[14px] w-8 h-8 rounded-full bg-teal-600 border-2 border-white shadow-xl flex items-center justify-center pointer-events-auto">
            {/* Arrows */}
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </div>
        </div>

        {/* INVISIBLE RANGE INPUT OVERLAY FOR DRAGGING */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={handleSliderChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
          aria-label="Before and after website design slider control"
        />
      </div>

      {/* Captions Grid */}
      <div className="grid grid-cols-2 gap-4 mt-3 px-1 text-xs text-slate-500 dark:text-slate-400">
        <p className="border-l-2 border-red-500/50 pl-2 leading-relaxed">
          <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">Original Website</span>
          {beforeCaption}
        </p>
        <p className="border-l-2 border-teal-500/50 pl-2 leading-relaxed">
          <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">TECDIT Redesign</span>
          {afterCaption}
        </p>
      </div>
    </div>
  );
}
