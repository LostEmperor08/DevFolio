"use client";

import React, { useState, useRef, useSyncExternalStore } from "react";
import { ProjectData } from "@/lib/content";
import {
  Layers,
  ArrowRight,
  Play,
  RotateCcw,
  Sliders,
} from "lucide-react";

interface ProjectXRayCardProps {
  project: ProjectData;
}

const coarsePointer = "(pointer: coarse)";

function subscribeToPointer(listener: () => void) {
  const media = window.matchMedia(coarsePointer);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function ProjectXRayCard({ project }: ProjectXRayCardProps) {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 - 100
  const isCoarsePointer = useSyncExternalStore(
    subscribeToPointer,
    () => window.matchMedia(coarsePointer).matches,
    () => false,
  );
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Micro-demo terminal state
  const [isDemoRunning, setIsDemoRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // Slider Dragging handler (for fine pointers only to prevent mobile scroll interference)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (isCoarsePointer) return;
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isCoarsePointer || !isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isCoarsePointer) return;
    isDragging.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignored
    }
  };

  // Keyboard accessibility for fine and keyboard users
  const handleSliderKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((prev) => Math.max(0, prev - 10));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((prev) => Math.min(100, prev + 10));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSliderPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setSliderPos(100);
    }
  };

  // Run the embedded micro-demo
  const runMicroDemo = async () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setTerminalLogs([]);

    const lines = [
      `Example command: ${project.microDemo.command}`,
      ...project.microDemo.output,
    ];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTerminalLogs(lines);
    } else {
      for (const line of lines) {
        await new Promise((resolve) => setTimeout(resolve, 220));
        setTerminalLogs((previous) => [...previous, line]);
      }
    }

    setIsDemoRunning(false);
  };

  return (
    <article className="rounded-2xl border border-zinc-800/80 bg-zinc-950/60 backdrop-blur-xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] space-y-6 hover:border-red-500/40 transition-all duration-300 group">
      {/* 1. Header & Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 font-medium">
              {project.category}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-xs font-mono text-zinc-400">Simulated walkthrough</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-red-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-zinc-400 text-sm sm:text-base mt-1.5 max-w-2xl leading-relaxed">
            {project.tagline}
          </p>
        </div>

      </div>

      {/* 3. The Architecture X-Ray Inspection Stage (Interactive Slider or Mobile Toggle) */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-red-400" />
            <span>Interactive X-Ray: Peel UI to reveal internal pipeline architecture</span>
          </span>

          {/* Mobile/Coarse Tactile Toggle Button Switcher */}
          {isCoarsePointer ? (
            <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-900 border border-zinc-800 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  setSliderPos(100);
                }}
                className={`py-1 px-2.5 rounded text-[11px] font-mono transition-colors ${
                  sliderPos >= 50
                    ? "bg-red-950/80 text-white border border-red-500/60 font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                [ UI View ]
              </button>
              <button
                type="button"
                onClick={() => {
                  setSliderPos(0);
                }}
                className={`py-1 px-2.5 rounded text-[11px] font-mono transition-colors ${
                  sliderPos < 50
                    ? "bg-red-950/80 text-white border border-red-500/60 font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                [ Blueprint View ]
              </button>
            </div>
          ) : (
            <span className="text-zinc-500 text-[11px] hidden sm:inline">
              Frontend UI ⟵ Split {Math.round(sliderPos)}% (Use Arrow Keys) ⟶ Blueprint
            </span>
          )}
        </div>

        <div
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { isDragging.current = false; }}
          className={`relative w-full h-72 sm:h-80 rounded-xl border border-zinc-800 bg-black overflow-hidden select-none ${
            isCoarsePointer ? "cursor-default" : "cursor-ew-resize touch-none"
          }`}
          style={{ WebkitUserSelect: "none" }}
        >
          {/* UNDERNEATH LAYER: Architecture Blueprint X-Ray */}
          <div className="absolute inset-0 bg-[#08080c] p-6 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <span className="text-[11px] font-mono text-red-400 uppercase tracking-wider flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                Under-The-Hood Pipeline Architecture
              </span>
              <span className="text-[10px] font-mono text-zinc-500">Illustrative flow</span>
            </div>

            {/* Architecture Node Conduit Graph */}
            <div className="flex items-center justify-between gap-2 my-auto overflow-x-auto py-2">
              {project.architectureNodes.map((node, nIdx) => (
                <React.Fragment key={node.name}>
                  <div className="flex-1 min-w-[100px] max-w-[140px] p-2.5 rounded-lg border border-red-900/40 bg-zinc-950/90 shadow-lg flex flex-col justify-between text-center relative group/node">
                    <span className="text-[9px] font-mono uppercase text-red-400/80 mb-1">
                      {node.type}
                    </span>
                    <span className="text-xs font-semibold text-white truncate">
                      {node.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 mt-1 line-clamp-2 leading-tight">
                      {node.desc}
                    </span>
                  </div>

                  {nIdx < project.architectureNodes.length - 1 && (
                    <div className="flex items-center justify-center text-red-500/50">
                      <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="text-[11px] font-mono text-zinc-500 border-t border-zinc-800/80 pt-2 flex items-center justify-between">
              <span>Stack: {project.stack.join(" • ")}</span>
              <span className="text-red-400">Proposed stack</span>
            </div>
          </div>

          {/* TOP LAYER: Clean Frontend Mockup (clipped by sliderPos) */}
          <div
            className="absolute inset-0 bg-zinc-950 p-6 flex flex-col justify-between"
            style={{
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
            }}
          >
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-xs font-mono text-zinc-400 ml-2">Interface mockup</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                Client View
              </span>
            </div>

            {/* Frontend mockup content */}
            <div className="my-auto space-y-3">
              <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-medium text-white">Example display</span>
                  <span className="text-xs font-mono text-emerald-400">Not live</span>
                </div>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  {project.frontendPreview}
                </p>
              </div>

              {/* Mock telemetry pills */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-[11px] font-mono text-zinc-500 pt-2 border-t border-zinc-800/80">
              {isCoarsePointer ? "Use toggle buttons to inspect" : "Drag handle right to reveal backend architecture ➔"}
            </div>
          </div>

          {/* Draggable Divider Handle (rendered and interactive for non-coarse pointers) */}
          {!isCoarsePointer && (
            <div
              role="slider"
              tabIndex={0}
              aria-label="X-Ray architecture slider"
              aria-valuenow={Math.round(sliderPos)}
              aria-valuemin={0}
              aria-valuemax={100}
              onPointerDown={handlePointerDown}
              onKeyDown={handleSliderKeyDown}
              className="absolute top-0 bottom-0 w-1 bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)] cursor-ew-resize flex items-center justify-center group/handle focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="h-8 w-6 rounded-full bg-zinc-900 border-2 border-red-500 shadow-xl flex items-center justify-center group-hover/handle:scale-110 transition-transform">
                <div className="flex gap-0.5">
                  <span className="h-3 w-0.5 bg-red-400 rounded-full" />
                  <span className="h-3 w-0.5 bg-red-400 rounded-full" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Embedded Micro-Demo Terminal */}
      <div className="rounded-xl border border-zinc-800/80 bg-black/80 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <Sliders className="w-3.5 h-3.5 text-red-400" />
            <span>Scripted demo</span>
          </div>

          <button
            onClick={runMicroDemo}
            disabled={isDemoRunning}
            aria-label={isDemoRunning ? "Playing simulated output" : `Run simulated demo: ${project.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-white bg-zinc-900 hover:bg-zinc-800 border border-red-500/40 hover:border-red-500 transition-all disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
          >
            {isDemoRunning ? (
              <>
                <RotateCcw className="w-3 h-3 animate-spin text-red-400" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-red-400 fill-red-400" />
                <span>Run simulated demo</span>
              </>
            )}
          </button>
        </div>

        {/* Terminal Output Screen */}
        <div role="log" aria-label="Simulated output" className="min-h-[90px] max-h-36 overflow-auto break-words p-3 rounded-lg bg-[#070709] border border-zinc-900 font-mono text-[11px] space-y-1.5 text-zinc-400 select-text">
          {terminalLogs.length === 0 ? (
            <p className="text-zinc-600 italic">
              Plays a prepared example for {project.microDemo.prompt.toLowerCase()}. It does not execute a command.
            </p>
          ) : (
            terminalLogs.map((log, lIdx) => (
              <p
                key={lIdx}
                className={
                  log.startsWith("Example command:")
                    ? "text-red-400 font-semibold"
                    : log.includes("✓")
                    ? "text-emerald-400"
                    : "text-zinc-300"
                }
              >
                {log}
              </p>
            ))
          )}
        </div>
      </div>
    </article>
  );
}
