const heroArch = "https://media.invitestory.in/seashell-vows/src/assets/hero-arch.jpg";
const floral = "https://media.invitestory.in/seashell-vows/src/assets/floral-spray.png";
const coupleImg = "https://media.invitestory.in/seashell-vows/src/assets/couple-walking.png";
import { PetalTap } from "./PetalTap";
import { useParallax } from "@/hooks/use-reveal";
import { couple, venue } from "@/lib/wedding";

export function Hero() {
  const bg = useParallax(0.35);
  const fg = useParallax(0.12);

  return (
    <PetalTap>
      <header className="relative flex min-h-[100svh] flex-col items-center justify-end overflow-hidden paper">
        <div
          className="absolute inset-x-0 top-0 h-[66svh]"
          style={{ transform: `translate3d(0, ${bg}px, 0)`, willChange: "transform" }}
        >
          <img
            src={heroArch}
            alt="Watercolor wedding arch at sunset"
            width={1024}
            height={1536}
            className="h-full w-full object-cover object-top animate-bloom"
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-veil)" }} />
        </div>

        <img
          src={floral}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          className="pointer-events-none absolute -left-10 top-6 w-36 opacity-70 animate-float-soft"
          style={{ transform: `translate3d(0, ${bg * 0.5}px, 0)` }}
        />
        <img
          src={floral}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          className="pointer-events-none absolute -right-12 top-24 w-32 -scale-x-100 opacity-60 animate-float-soft"
          style={{ animationDelay: "1.4s", transform: `translate3d(0, ${bg * 0.35}px, 0)` }}
        />

        <div
          className="relative z-10 mt-14 flex w-full flex-col items-center px-6 pt-4"
          style={{ transform: `translate3d(0, ${-fg * 0.4}px, 0)` }}
        >
          <img
            src={coupleImg}
            alt="Bride and groom walking hand in hand"
            width={1024}
            height={1536}
            className="pointer-events-none w-[48%] max-w-[215px] object-contain animate-bloom drop-shadow-[0_18px_28px_rgba(92,80,68,0.18)]"
          />
        </div>

        <div
          className="relative z-20 -mt-6 flex w-full flex-col items-center bg-[linear-gradient(180deg,transparent_0%,color-mix(in_oklab,var(--color-background)_92%,transparent)_14%,var(--color-background)_34%)] px-6 pb-12 pt-8 text-center"
          style={{ transform: `translate3d(0, ${-fg}px, 0)` }}
        >
          <p
            dir="rtl"
            lang="ar"
            className="text-2xl font-medium tracking-normal text-[#7c5c2d] animate-ink sm:text-[1.75rem]"
            style={{ animationDelay: "0.2s" }}
          >
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
          <p
            className="mt-2 script text-xl text-[#8a6530] animate-ink sm:text-2xl"
            style={{ animationDelay: "0.4s" }}
          >
            Wedding Celebration
          </p>
          <h1
            className="mt-3 font-display text-[2.7rem] leading-[1.08] text-foreground animate-ink sm:text-[3.35rem]"
            style={{ animationDelay: "0.7s" }}
          >
            <span>{couple.groom}</span>
            <span className="mt-1.5 block font-body text-sm font-medium uppercase tracking-[0.16em] text-foreground/75 sm:text-base">
              {couple.groomFather}
            </span>
            <span className="script my-2.5 block text-2xl text-[#8a6530] sm:text-[1.75rem]">
              weds
            </span>
            <span>{couple.bride}</span>
            <span className="mt-1.5 block font-body text-sm font-medium uppercase tracking-[0.16em] text-foreground/75 sm:text-base">
              {couple.brideFather}
            </span>
          </h1>
          <p
            className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-foreground/80 animate-ink sm:text-sm"
            style={{ animationDelay: "1s" }}
          >
            {couple.dateLabel}
          </p>
          <p
            className="mt-2 text-xs font-medium uppercase tracking-[0.22em] text-foreground/80 animate-ink sm:text-sm"
            style={{ animationDelay: "1.15s" }}
          >
            {venue.name}, Colonel Ganj · Gonda (U.P.)
          </p>
        </div>
      </header>
    </PetalTap>
  );
}
