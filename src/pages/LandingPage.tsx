import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function LandingPage() {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = backgroundRef.current;
      if (
        !element ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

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
    <>
    <nav className="fixed text-white p-8 font-grotesk"> ♟️ ChessWarped </nav>

      <div
        ref={backgroundRef}
        className="grid-background min-h-screen bg-black/80 text-white flex justify-center items-center text-center"
      >
        <div className=" flex flex-col w-full max-w-3xl gap-8">
          <button className="bg-(--chess-green) text-white font-bold font-grotesk py-4 px-6 rounded-3xl w-fit hover:bg-green-400 transition-colors duration-300 self-center text-4xl -rotate-5">
            Replay 26'
          </button>

          <section>
            <h1 className="font-grotesk text-8xl font-semibold">
              CHESS <section>WARPED</section>
            </h1>
          </section>
          <p className="font-poppins text-center text-lg tracking-tight text-stone-400">
            Type a chess.com username. We replay your 2026 as a story: commits,
            streaks, stars, languages. Then you get a card to share.
          </p>

          <section>
            <div>
              <input
                type="text"
                placeholder="Chess.com Username"
                className=" border-2 border-white border-b-green-400 border-l-green-400 rounded-4xl px-5 py-3 text-stone-300 font-poppins text-lg w-full max-w-md"
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
