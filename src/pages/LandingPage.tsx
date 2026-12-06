import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const REVEAL_DURATION = 0.8;
const REVEAL_STAGGER = 0.15;
const REVEAL_OFFSET = 50;
const REVEAL_EASE = "power2.out";

const WARP_START_SCALE = 0;
const WARP_END_SCALE = 15;
const WARP_DURATION = 0.8;
const WARP_EASE = "elastic";

export default function LandingPage() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!prefersReducedMotion) {
        const revealTimeline = gsap.timeline();

        revealTimeline
          .fromTo(
            "[data-reveal]",
            { autoAlpha: 0, y: REVEAL_OFFSET },
            {
              autoAlpha: 1,
              y: 0,
              duration: REVEAL_DURATION,
              ease: REVEAL_EASE,
              stagger: REVEAL_STAGGER,
              clearProps: "opacity,transform,visibility",
            },
          )
          .fromTo(
            "#title-warp-map",
            { attr: { scale: WARP_START_SCALE } },
            {
              attr: { scale: WARP_END_SCALE },
              duration: WARP_DURATION,
              ease: WARP_EASE,
            },
          );
      }

      const element = backgroundRef.current;
      if (!element || prefersReducedMotion) return;

      gsap.fromTo(
        element,
        { backgroundPosition: "0px 0px, 0px 0px" },
        {
          backgroundPosition: "0px 55px, 0px 55px",
          duration: 1,
          ease: "none",
          repeat: -1,
        },
      );
    },
    { scope: backgroundRef },
  );

  return (
    <div
      ref={backgroundRef}
      className="grid-background relative flex min-h-screen flex-col bg-black/80 text-white"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute h-0 w-0"
      >
        <filter id="title-warp" x="-15%" y="-25%" width="130%" height="150%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.08"
            numOctaves="1"
            seed="8"
            result="noise"
          />
          <feDisplacementMap
            id="title-warp-map"
            in="SourceGraphic"
            in2="noise"
            scale={WARP_END_SCALE}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <nav
        data-reveal
        className="fixed inset-x-0 top-0 z-10 px-6 py-8 font-grotesk text-white"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center gap-2">
          <span className="flex items-center font-bold">
            <img src="/logo.png" alt="" className="h-6 w-6" />
            ChessWarped
          </span>
          <span className="text-xs text-(--chess-green)">2026</span>
        </div>
      </nav>

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-28 text-center">
        <div className="flex w-full max-w-3xl flex-col gap-8">
          <button
            data-reveal
            type="button"
            className="-rotate-8 self-center rounded-3xl bg-(--chess-green) px-6 py-4 font-grotesk text-3xl font-bold text-white transition-colors duration-300 hover:bg-green-400 sm:text-4xl"
          >
            Replay 26'
          </button>

          <h1
            data-reveal
            className="font-grotesk text-5xl font-semibold sm:text-7xl md:text-8xl"
          >
            CHESS <span className="title-warp block">WARPED.</span>
          </h1>

          <p
            data-reveal
            className="font-poppins text-center text-lg text-stone-300"
          >
            Type a chess.com username. We replay your 2026 as a story: games,
            wins, streaks and achievements. Then you get a card to share.
          </p>

          <div data-reveal className="relative mx-auto w-full max-w-md">
            <input
              type="text"
              aria-label="Chess.com username"
              placeholder="Chess.com Username"
              className="w-full rounded-4xl border-b-5 border-r-2 border-(--chess-green) bg-white/80 py-3 pl-6 pr-36 font-poppins text-lg font-semibold text-stone-700 shadow-xl shadow-(--chess-green)/50 outline-none transition focus:border-b-7 focus:border-r-4"
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-3xl bg-(--chess-green) px-4 py-2 font-grotesk text-sm font-bold text-white transition-colors sm:text-base"
            >
              Unwarp 2026
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 mt-auto px-6 py-2">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 font-poppins text-sm text-stone-400 sm:flex-row">
          <span>© 2026 ChessWarped</span>
          <a
            href="https://github.com/bullydev404"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-lime-300"
          >
            <span className="text-(--chess-green)">Bullydev</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
