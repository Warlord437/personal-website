"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type AnimatedGraphBackdropProps = {
  className?: string;
};

type SystemNodeId =
  | "repository"
  | "indexer"
  | "graph-builder"
  | "retrieval-engine"
  | "context-window"
  | "llm"
  | "citations";

type SystemNode = {
  id: SystemNodeId;
  label: string;
  x: number;
  y: number;
  parallax: number;
  summary: string;
  detail: string;
};

type SystemEdge = {
  id: string;
  from: SystemNodeId;
  to: SystemNodeId;
  delay: number;
};

const systemNodes: readonly SystemNode[] = [
  {
    id: "repository",
    label: "Repository",
    x: 16,
    y: 20,
    parallax: 5,
    summary: "The raw codebase, file tree, and docs that supply the system's source context.",
    detail: "Everything downstream is grounded in the repository itself rather than a detached knowledge layer.",
  },
  {
    id: "indexer",
    label: "Indexer",
    x: 39,
    y: 14,
    parallax: 7,
    summary: "Parses files and metadata into a searchable representation.",
    detail: "This stage turns scattered source artifacts into structured signals the rest of the system can navigate.",
  },
  {
    id: "graph-builder",
    label: "Graph Builder",
    x: 67,
    y: 21,
    parallax: 6,
    summary: "Maps file relationships, dependencies, and architectural connections.",
    detail: "The graph makes the repository explainable at the system level, not just at the file level.",
  },
  {
    id: "retrieval-engine",
    label: "Retrieval Engine",
    x: 79,
    y: 41,
    parallax: 8,
    summary: "Pulls the most relevant repository fragments for the current question.",
    detail: "It narrows the search space so the answer starts from useful evidence instead of broad guessing.",
  },
  {
    id: "context-window",
    label: "Context Window",
    x: 54,
    y: 56,
    parallax: 7,
    summary: "Packages retrieved signals into the working context passed to the model.",
    detail: "This is where relevance becomes usable reasoning input instead of raw retrieved fragments.",
  },
  {
    id: "llm",
    label: "LLM",
    x: 27,
    y: 69,
    parallax: 8,
    summary: "Synthesizes an answer using the bounded repository context.",
    detail: "The model reasons over curated evidence rather than operating as an unconstrained black box.",
  },
  {
    id: "citations",
    label: "Citations",
    x: 67,
    y: 80,
    parallax: 5,
    summary: "Returns traceable references so developers can inspect where the answer came from.",
    detail: "Citations close the trust loop by making the output auditable and easier to verify in code.",
  },
] as const;

const systemEdges: readonly SystemEdge[] = [
  { id: "repository-indexer", from: "repository", to: "indexer", delay: 0 },
  { id: "indexer-graph-builder", from: "indexer", to: "graph-builder", delay: 0.2 },
  {
    id: "graph-builder-retrieval-engine",
    from: "graph-builder",
    to: "retrieval-engine",
    delay: 0.4,
  },
  {
    id: "retrieval-engine-context-window",
    from: "retrieval-engine",
    to: "context-window",
    delay: 0.6,
  },
  { id: "context-window-llm", from: "context-window", to: "llm", delay: 0.8 },
  { id: "llm-citations", from: "llm", to: "citations", delay: 1 },
] as const;

function getNode(id: SystemNodeId) {
  const node = systemNodes.find((entry) => entry.id === id);

  if (!node) {
    throw new Error(`Unknown system node: ${id}`);
  }

  return node;
}

function GraphNodeButton({
  node,
  active,
  connected,
  pointerX,
  pointerY,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: {
  node: SystemNode;
  active: boolean;
  connected: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}) {
  const offsetX = useTransform(pointerX, [-1, 1], [-node.parallax, node.parallax]);
  const offsetY = useTransform(pointerY, [-1, 1], [-node.parallax, node.parallax]);

  return (
    <motion.button
      type="button"
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={onSelect}
      aria-pressed={active}
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        x: offsetX,
        y: offsetY,
      }}
      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-full border px-4 py-2.5 backdrop-blur-xl transition duration-300",
          active
            ? "border-cyan-300/30 bg-cyan-300/12 shadow-[0_0_32px_rgba(34,211,238,0.16)]"
            : connected
              ? "border-white/16 bg-white/[0.07] shadow-[0_0_18px_rgba(96,165,250,0.08)]"
              : "border-white/10 bg-white/[0.04]",
        )}
      >
        <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(103,232,249,0.82),transparent)] opacity-0 transition duration-300 group-hover:opacity-100" />
        <div className="relative flex items-center gap-2.5">
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full transition duration-300",
              active
                ? "bg-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                : connected
                  ? "bg-cyan-300/80"
                  : "bg-white/32",
            )}
          />
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/82">
            {node.label}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function AnimatedGraphBackdrop({ className }: AnimatedGraphBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const [hoveredNodeId, setHoveredNodeId] = useState<SystemNodeId | null>(null);
  const [activeNodeId, setActiveNodeId] = useState<SystemNodeId>("repository");

  const highlightedNodeId = hoveredNodeId ?? activeNodeId;
  const activeNode = getNode(activeNodeId);

  const connectedNodeIds = useMemo(() => {
    if (!highlightedNodeId) {
      return new Set<SystemNodeId>();
    }

    const ids = new Set<SystemNodeId>([highlightedNodeId]);

    systemEdges.forEach((edge) => {
      if (edge.from === highlightedNodeId || edge.to === highlightedNodeId) {
        ids.add(edge.from);
        ids.add(edge.to);
      }
    });

    return ids;
  }, [highlightedNodeId]);

  const connectedEdgeIds = useMemo(() => {
    if (!highlightedNodeId) {
      return new Set<string>();
    }

    return new Set(
      systemEdges
        .filter((edge) => edge.from === highlightedNodeId || edge.to === highlightedNodeId)
        .map((edge) => edge.id),
    );
  }, [highlightedNodeId]);

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;

    pointerX.set(x);
    pointerY.set(y);
  }

  function handlePointerLeave() {
    if (!prefersReducedMotion) {
      pointerX.set(0);
      pointerY.set(0);
    }

    setHoveredNodeId(null);
  }

  return (
    <div
      className={cn("relative isolate aspect-[1.05] w-full max-w-[38rem]", className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-panel backdrop-blur-2xl" />
      <div className="absolute inset-6 rounded-[1.5rem] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.08),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.08),transparent_30%)]" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.36, 0.58, 0.36],
              }
        }
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <div className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-slate-950/58 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/48 backdrop-blur-md">
        Hover nodes. Click to inspect.
      </div>

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 z-10 h-full w-full p-6 sm:p-8"
        role="img"
        aria-label="Interactive Repo Assistant AI system graph"
      >
        <defs>
          <linearGradient id="system-graph-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(103,232,249)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="rgb(167,139,250)" stopOpacity="0.42" />
          </linearGradient>
          <filter id="system-graph-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {systemEdges.map((edge) => {
          const start = getNode(edge.from);
          const end = getNode(edge.to);
          const connected = connectedEdgeIds.has(edge.id);
          const path = `M ${start.x} ${start.y} L ${end.x} ${end.y}`;

          return (
            <g key={edge.id}>
              <motion.path
                d={path}
                stroke="url(#system-graph-line)"
                strokeWidth={connected ? 1.8 : 1.2}
                strokeLinecap="round"
                fill="none"
                filter="url(#system-graph-glow)"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.12 }}
                animate={{
                  pathLength: 1,
                  opacity: connected ? 0.74 : 0.26,
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
              {!prefersReducedMotion ? (
                <motion.circle
                  r={connected ? 0.95 : 0.65}
                  fill={connected ? "rgba(103,232,249,0.95)" : "rgba(103,232,249,0.42)"}
                  animate={{
                    cx: [start.x, end.x],
                    cy: [start.y, end.y],
                    opacity: connected ? [0, 1, 0] : [0, 0.55, 0],
                  }}
                  transition={{
                    duration: connected ? 1.4 : 2.2,
                    delay: edge.delay,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      <div className="absolute inset-0 z-20">
        {systemNodes.map((node) => (
          <GraphNodeButton
            key={node.id}
            node={node}
            active={activeNodeId === node.id}
            connected={connectedNodeIds.has(node.id)}
            pointerX={pointerX}
            pointerY={pointerY}
            onHoverStart={() => setHoveredNodeId(node.id)}
            onHoverEnd={() => setHoveredNodeId(null)}
            onSelect={() => setActiveNodeId(node.id)}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 10, filter: "blur(10px)" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-4 bottom-4 z-30 rounded-[1.5rem] border border-white/10 bg-slate-950/72 p-4 shadow-[0_24px_60px_rgba(2,6,23,0.5)] backdrop-blur-xl sm:left-4 sm:right-auto sm:w-[21rem]"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/44">
                System Component
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.35)]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-white">{activeNode.label}</h3>
              <p className="text-sm leading-6 text-white/72">{activeNode.summary}</p>
            </div>
            <div className="rounded-[1.1rem] border border-cyan-300/10 bg-cyan-300/6 px-4 py-3">
              <p className="text-sm leading-6 text-white/68">{activeNode.detail}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
