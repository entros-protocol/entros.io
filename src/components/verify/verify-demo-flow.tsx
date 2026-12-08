"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MicOff,
  RotateCcw,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import {
  PrivacyFooter,
  RAIL_STEPS,
  STATE_ICON_CLASS,
  STATE_ICON_STROKE,
  StateIcon,
  VerifyConsole,
  type RailState,
} from "./console";
import {
  primaryVerificationActionClass,
  secondaryVerificationActionClass,
  verificationFocusRing,
} from "./verification-styles";

type DemoStep = 0 | 1 | 2 | 3 | 4;

interface Point {
  x: number;
  y: number;
}

interface DemoRound {
  word: string;
  waypoints: readonly Point[];
}

const GRID = 1000;
const HIT_RADIUS = 135;

const DEMO_ROUNDS: readonly DemoRound[] = [
  {
    word: "harbor",
    waypoints: [
      { x: 220, y: 740 },
      { x: 340, y: 340 },
      { x: 670, y: 270 },
      { x: 780, y: 690 },
    ],
  },
  {
    word: "lantern",
    waypoints: [
      { x: 210, y: 270 },
      { x: 740, y: 290 },
      { x: 320, y: 680 },
      { x: 790, y: 720 },
    ],
  },
  {
    word: "copper",
    waypoints: [
      { x: 500, y: 210 },
      { x: 230, y: 530 },
      { x: 560, y: 780 },
      { x: 790, y: 420 },
    ],
  },
];

const PIPELINE_STAGES: readonly { label: string; detail: string }[] = [
  {
    label: "Extract local features",
    detail: "Summarizes voice, motion, and touch locally in the browser",
  },
  {
    label: "Validate session signals",
    detail: "Skipped in offline preview; no data reaches a server",
  },
  {
    label: "Compute zero-knowledge proof",
    detail: "Skipped in offline preview; sample stage shown only",
  },
  {
    label: "Prepare Solana transaction",
    detail: "Ready for one wallet signature in live devnet mode",
  },
  {
    label: "Confirm Entros Anchor",
    detail: "Simulated final state; no on-chain record is written",
  },
];

const demoBackActionClass = secondaryVerificationActionClass.replace(
  "h-11",
  "h-12",
);

const DEMO_FOOTER_LINES = [
  "Local preview only. No audio, motion, or touch data leaves this browser.",
] as const;

const subscribeReducedMotion = (notify: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

const readReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Interactive local walkthrough of the legacy five-step paired browser flow.
 * Runs entirely in React state without wallet connections, microphone prompts,
 * or backend requests while live devnet validation services are offline.
 */
export function VerifyDemoFlow() {
  const [step, setStep] = useState<DemoStep>(0);
  const [roundIndex, setRoundIndex] = useState(0);
  const [reached, setReached] = useState(0);
  const [stroke, setStroke] = useState<Point[]>([]);
  const [dragging, setDragging] = useState(false);
  const [pipelineIndex, setPipelineIndex] = useState(0);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    readReducedMotion,
    () => false,
  );

  useEffect(() => {
    if (step !== 2) return;
    if (reducedMotion) return;
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPipelineIndex(1), 220),
      setTimeout(() => setPipelineIndex(2), 460),
      setTimeout(() => setPipelineIndex(3), 700),
    ];
    return () => {
      for (const timer of timers) clearTimeout(timer);
    };
  }, [step, reducedMotion]);

  const round = DEMO_ROUNDS[roundIndex] ?? DEMO_ROUNDS[0]!;
  const roundComplete = reached >= round.waypoints.length;
  const activePipelineStage = reducedMotion ? 3 : pipelineIndex;

  function resetRoundTrace(nextRound: number) {
    setRoundIndex(nextRound);
    setReached(0);
    setStroke([]);
    setDragging(false);
  }

  function startDemo() {
    resetRoundTrace(0);
    setPipelineIndex(0);
    setStep(1);
  }

  function restartDemo() {
    resetRoundTrace(0);
    setPipelineIndex(0);
    setStep(0);
  }

  function advanceRound() {
    if (!roundComplete) return;
    if (roundIndex < DEMO_ROUNDS.length - 1) {
      resetRoundTrace(roundIndex + 1);
      return;
    }
    setPipelineIndex(0);
    setStep(2);
  }

  function toGridPoint(event: ReactPointerEvent<HTMLDivElement>): Point | null {
    const rect = surfaceRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const x = Math.max(0, Math.min(GRID, ((event.clientX - rect.left) / rect.width) * GRID));
    const y = Math.max(0, Math.min(GRID, ((event.clientY - rect.top) / rect.height) * GRID));
    return { x, y };
  }

  function hitNextWaypoint(point: Point, currentReached: number): number {
    let next = currentReached;
    while (next < round.waypoints.length) {
      const target = round.waypoints[next]!;
      if (dist(point, target) <= HIT_RADIUS) {
        next += 1;
      } else {
        break;
      }
    }
    return next;
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (roundComplete) return;
    const point = toGridPoint(event);
    if (!point) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDragging(true);
    setStroke((prev) => (reached === 0 ? [point] : [...prev, point]));
    setReached((prev) => hitNextWaypoint(point, prev));
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging || roundComplete) return;
    const point = toGridPoint(event);
    if (!point) return;
    setStroke((prev) => (prev.length >= 240 ? prev : [...prev, point]));
    setReached((prev) => hitNextWaypoint(point, prev));
  }

  function handlePointerEnd() {
    setDragging(false);
  }

  function handleWaypointSelect(index: number) {
    if (index > reached) return;
    if (index === reached) {
      const target = round.waypoints[index]!;
      setStroke((prev) => [...prev, target]);
      setReached(index + 1);
    }
  }

  const rail: RailState =
    step === 4
      ? { current: 4, status: "complete" }
      : step === 0
        ? { current: 0, status: "ready" }
        : { current: step, status: "active" };

  const announcement =
    step === 0
      ? "Visual demo ready. Live verification is offline."
      : step === 1
        ? `Sample round ${roundIndex + 1} of ${DEMO_ROUNDS.length}. Word: ${round.word}.`
        : step === 2
          ? "Sample proof pipeline preview."
          : step === 3
            ? "Sample wallet signature step preview."
            : "Visual preview complete. No attestation was issued.";

  const footer = <PrivacyFooter lines={DEMO_FOOTER_LINES} />;

  let body: React.ReactNode;
  let actions: React.ReactNode;

  if (step === 0) {
    body = (
      <div className="space-y-6">
        <StateIcon>
          <Wallet className={STATE_ICON_CLASS} strokeWidth={STATE_ICON_STROKE} aria-hidden="true" />
        </StateIcon>
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground md:text-3xl">
            Visual preview of the legacy flow
          </h2>
          <p className="mx-auto max-w-md text-balance text-sm leading-relaxed text-muted">
            Walk through all five browser steps locally. No wallet connection,
            microphone access, or server requests are used.
          </p>
        </div>
      </div>
    );
    actions = (
      <button
        type="button"
        onClick={startDemo}
        className={primaryVerificationActionClass}
      >
        <span className="[text-box:trim-both_cap_alphabetic]">Start visual demo</span>
        <ArrowRight className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      </button>
    );
  } else if (step === 1) {
    const strokePoints = stroke.map((p) => `${Math.round(p.x)},${Math.round(p.y)}`).join(" ");
    const reachedPoints = round.waypoints
      .slice(0, reached)
      .map((p) => `${p.x},${p.y}`)
      .join(" ");

    body = (
      <div className="flex flex-col items-center">
        <div className="space-y-1">
          <p className="font-mono text-xs text-muted tabular-nums">
            Round {roundIndex + 1} of {DEMO_ROUNDS.length}
          </p>
          <p className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-foreground md:text-4xl">
            {round.word}
          </p>
          <p className="inline-flex items-center justify-center gap-1.5 text-xs text-muted">
            <MicOff className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="[text-box:trim-both_cap_alphabetic]">
              Microphone stays off in preview mode
            </span>
          </p>
        </div>

        <div className="mt-3.5 w-full max-w-[232px]">
          <div
            ref={surfaceRef}
            data-testid="demo-trace-surface"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className="relative aspect-square w-full cursor-crosshair touch-none select-none bg-background forced-colors:border forced-colors:border-[CanvasText]"
          >
            <span
              aria-live="polite"
              className="pointer-events-none absolute left-2.5 top-2 z-[1] font-mono text-xs text-muted tabular-nums"
            >
              {String(reached).padStart(2, "0")}/{String(round.waypoints.length).padStart(2, "0")}
            </span>
            <svg
              viewBox={`0 0 ${GRID} ${GRID}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {[250, 500, 750].map((line) => (
                <path
                  key={line}
                  d={`M${line} 0V${GRID}M0 ${line}H${GRID}`}
                  stroke="var(--color-foreground)"
                  strokeOpacity={0.07}
                  strokeWidth={2}
                />
              ))}
              <polyline
                points={round.waypoints.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="none"
                stroke="var(--color-solana-green)"
                strokeWidth={8}
                strokeOpacity={0.45}
                strokeDasharray="22 20"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              {reached >= 2 && (
                <polyline
                  points={reachedPoints}
                  fill="none"
                  stroke="var(--color-cyan)"
                  strokeWidth={10}
                  strokeOpacity={0.45}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              )}
              {stroke.length >= 2 && (
                <polyline
                  points={strokePoints}
                  fill="none"
                  stroke="var(--color-cyan)"
                  strokeWidth={10}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              )}
            </svg>
            {round.waypoints.map((point, index) => {
              const hit = index < reached;
              const isNext = index === reached;
              return (
                <button
                  key={`${round.word}-${index}`}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleWaypointSelect(index);
                  }}
                  aria-label={`Trace sample point ${index + 1} of ${round.waypoints.length}`}
                  aria-pressed={hit}
                  style={{
                    left: `${(point.x / GRID) * 100}%`,
                    top: `${(point.y / GRID) * 100}%`,
                  }}
                  className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center font-mono text-xs font-medium tabular-nums transition-colors duration-150 motion-reduce:transition-none forced-colors:border forced-colors:border-[ButtonText] ${verificationFocusRing} ${
                    hit
                      ? "bg-cyan text-background"
                      : isNext
                        ? "bg-foreground text-background"
                        : "bg-surface text-foreground"
                  }`}
                >
                  {hit ? (
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  ) : (
                    index + 1
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <p
          id="demo-trace-hint"
          className="mt-2.5 flex min-h-9 max-w-sm items-center justify-center text-xs leading-snug text-muted"
        >
          {roundComplete
            ? `Sample trace ${roundIndex + 1} complete locally. Nothing was submitted.`
            : `Drag or tap points 1 to ${round.waypoints.length} to continue.`}
        </p>
      </div>
    );
    actions = (
      <>
        <button
          type="button"
          onClick={() => {
            if (roundIndex > 0) {
              resetRoundTrace(roundIndex - 1);
            } else {
              setStep(0);
            }
          }}
          className={demoBackActionClass}
        >
          <ArrowLeft className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="[text-box:trim-both_cap_alphabetic]">Back</span>
        </button>
        <button
          type="button"
          onClick={advanceRound}
          disabled={!roundComplete}
          aria-describedby="demo-trace-hint"
          className={primaryVerificationActionClass}
        >
          <span className="[text-box:trim-both_cap_alphabetic]">
            {roundIndex < DEMO_ROUNDS.length - 1 ? "Next round" : "Continue to proof"}
          </span>
          <ArrowRight className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </button>
      </>
    );
  } else if (step === 2) {
    const activeDetail =
      PIPELINE_STAGES[activePipelineStage]?.detail ?? PIPELINE_STAGES[0]!.detail;

    body = (
      <div className="flex flex-col items-center">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground">
            Sample proof pipeline
          </h2>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
            In live mode, the client extracts summaries and submits a
            zero-knowledge proof. Nothing runs or uploads here.
          </p>
        </div>

        <ol className="mt-4 flex w-full max-w-md flex-col gap-1.5 text-left">
          {PIPELINE_STAGES.map((item, index) => {
            const done = index < activePipelineStage;
            const active = index === activePipelineStage;
            return (
              <li
                key={item.label}
                aria-current={active ? "step" : undefined}
                className="grid min-h-10 grid-cols-[1.5rem_1fr_auto] items-center gap-3 bg-background px-4 py-2 forced-colors:border forced-colors:border-[CanvasText]"
              >
                <span className="flex h-5 w-5 items-center justify-center font-mono text-xs tabular-nums" aria-hidden="true">
                  {done ? (
                    <Check className="h-4 w-4 text-cyan" strokeWidth={2.25} />
                  ) : (
                    <span className={active ? "text-foreground" : "text-muted"}>
                      {index + 1}
                    </span>
                  )}
                </span>
                <span
                  className={`min-w-0 truncate text-sm font-medium ${
                    done || active ? "text-foreground" : "text-muted"
                  }`}
                >
                  {item.label}
                </span>
                <span className="font-mono text-xs text-muted">
                  {done ? "Shown" : active ? "Sample" : "Next"}
                </span>
              </li>
            );
          })}
        </ol>

        <p className="mt-2.5 flex min-h-9 max-w-md items-center justify-center text-xs leading-snug text-muted">
          {activeDetail}
        </p>
      </div>
    );
    actions = (
      <>
        <button
          type="button"
          onClick={() => setStep(1)}
          className={demoBackActionClass}
        >
          <ArrowLeft className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="[text-box:trim-both_cap_alphabetic]">Back</span>
        </button>
        <button
          type="button"
          onClick={() => setStep(3)}
          className={primaryVerificationActionClass}
        >
          <span className="[text-box:trim-both_cap_alphabetic]">Continue to sign</span>
          <ArrowRight className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </button>
      </>
    );
  } else if (step === 3) {
    body = (
      <div className="flex flex-col items-center">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground">
            Sample signature prompt
          </h2>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
            Live devnet verification asks the connected Solana wallet to approve
            one transaction. Preview mode skips wallet signing completely.
          </p>
        </div>

        <dl className="mt-5 grid w-full max-w-md grid-cols-1 gap-2 text-left">
          {[
            { label: "Action", value: "Record verification commitment" },
            { label: "Network", value: "Solana devnet" },
            { label: "Wallet signature", value: "Not requested (preview)" },
            { label: "Server requests", value: "0" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex min-h-11 flex-wrap items-center justify-between gap-2 bg-background px-4 py-2.5 forced-colors:border forced-colors:border-[CanvasText]"
            >
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="font-mono text-xs text-foreground tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
    actions = (
      <>
        <button
          type="button"
          onClick={() => {
            setPipelineIndex(3);
            setStep(2);
          }}
          className={demoBackActionClass}
        >
          <ArrowLeft className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="[text-box:trim-both_cap_alphabetic]">Back</span>
        </button>
        <button
          type="button"
          onClick={() => setStep(4)}
          className={primaryVerificationActionClass}
        >
          <span className="[text-box:trim-both_cap_alphabetic]">Preview completion</span>
          <ArrowRight className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </button>
      </>
    );
  } else {
    body = (
      <div className="flex flex-col items-center">
        <StateIcon tone="retry">
          <ShieldCheck className={STATE_ICON_CLASS} strokeWidth={STATE_ICON_STROKE} aria-hidden="true" />
        </StateIcon>
        <div className="mt-4 space-y-1.5">
          <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground md:text-3xl">
            Preview complete
          </h2>
          <p className="mx-auto max-w-md text-balance text-sm leading-relaxed text-muted">
            This sample walkthrough ran locally in your browser. No wallet was
            connected, no audio was captured, and no Entros Anchor was issued.
          </p>
        </div>

        <dl className="mt-4 grid w-full max-w-md grid-cols-1 gap-1.5 text-left">
          {[
            { label: "Status", value: "Sample preview, not verified" },
            { label: "Requests sent", value: "0" },
            { label: "Audio captured", value: "None" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex min-h-10 flex-wrap items-center justify-between gap-2 bg-background px-4 py-2 forced-colors:border forced-colors:border-[CanvasText]"
            >
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="font-mono text-xs text-foreground tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href="/technology"
          className={`mt-2.5 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--verification-accent-text)] transition-colors duration-150 hover:text-foreground motion-reduce:transition-none ${verificationFocusRing}`}
        >
          <span className="[text-box:trim-both_cap_alphabetic]">
            See the active voice firewall
          </span>
          <ArrowRight className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    );
    actions = (
      <button
        type="button"
        onClick={restartDemo}
        className={primaryVerificationActionClass}
      >
        <RotateCcw className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span className="[text-box:trim-both_cap_alphabetic]">Replay demo</span>
      </button>
    );
  }

  return (
    <VerifyConsole
      steps={RAIL_STEPS}
      rail={rail}
      announcement={announcement}
      viewKey="demo"
      footer={footer}
    >
      <div
        data-testid="demo-step-frame"
        className="flex min-h-[580px] flex-col text-center sm:min-h-[452px]"
      >
        <div className="flex flex-1 flex-col justify-center">{body}</div>
        <div className="mt-4 flex min-h-[106px] shrink-0 flex-wrap content-start items-center justify-center gap-2.5 sm:min-h-12 sm:content-center">
          {actions}
        </div>
      </div>
    </VerifyConsole>
  );
}
