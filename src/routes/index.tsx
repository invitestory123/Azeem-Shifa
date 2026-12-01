import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { Hero } from "@/components/wedding/Hero";
import { Countdown } from "@/components/wedding/Countdown";
import { Reveal } from "@/components/wedding/Section";
import { SectionTitle } from "@/components/wedding/Ornaments";
import { WishLantern } from "@/components/wedding/WishLantern";
import { WeddingFooter } from "@/components/wedding/WeddingFooter";
import { InvitationOpener } from "@/components/wedding/InvitationOpener";
import { MusicPlayer } from "@/components/wedding/MusicPlayer";
import { bestWishes, couple, events, venue, downloadICS } from "@/lib/wedding";
import { useParallax } from "@/hooks/use-reveal";
const floral = "https://media.invitestory.in/seashell-vows/src/assets/floral-spray.png";
const ringsVignette =
  "https://media.invitestory.in/seashell-vows/src/assets/rings-seashell-vignette.png";
const floralDivider =
  "https://media.invitestory.in/seashell-vows/src/assets/bougainvillea-divider.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohd. Azeem Khan & Shifa Khan | Wedding Invitation, 18–19 Dec 2026" },
      {
        name: "description",
        content:
          "With the blessings of our families, join us for the Barat & Nikah on 18 Dec 2026 and Bidai (Rukhsati) on 19 Dec 2026 at Nindura, Colonel Ganj, Gonda (U.P.).",
      },
      { property: "og:title", content: "Mohd. Azeem Khan & Shifa Khan | Wedding Invitation" },
      {
        property: "og:description",
        content:
          "With the blessings of our families, join us for the Barat & Nikah on 18 Dec 2026 and Bidai (Rukhsati) on 19 Dec 2026 at Nindura, Colonel Ganj, Gonda (U.P.).",
      },
      {
        property: "og:image",
        content: "https://media.invitestory.in/seashell-vows/src/assets/hero-arch.jpg",
      },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1024" },
      { property: "og:image:height", content: "1536" },
      {
        property: "og:image:alt",
        content: "Mohd. Azeem Khan and Shifa Khan wedding invitation artwork",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Mohd. Azeem Khan & Shifa Khan | Wedding Invitation" },
      {
        name: "twitter:description",
        content:
          "With the blessings of our families, join us for the Barat & Nikah on 18 Dec 2026 and Bidai (Rukhsati) on 19 Dec 2026 at Nindura, Colonel Ganj, Gonda (U.P.).",
      },
      {
        name: "twitter:image",
        content: "https://media.invitestory.in/seashell-vows/src/assets/hero-arch.jpg",
      },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const drift = useParallax(0.18);

  return (
    <main className="paper overflow-x-hidden">
      <InvitationOpener />
      <MusicPlayer />
      <Hero />

      {/* Countdown */}
      <section className="px-6 py-14">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-sm">
            Counting down to the Nikah
          </p>
          <div className="mt-6">
            <Countdown iso={couple.weddingISO} />
          </div>
        </Reveal>
      </section>

      {/* Invitation Message */}
      <section className="relative px-7 pb-16">
        <img
          src={floral}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1024}
          height={1024}
          className="pointer-events-none absolute -right-16 -top-6 w-40 opacity-40"
          style={{ transform: `translate3d(0, ${-drift * 0.4}px, 0)` }}
        />
        <Reveal>
          <SectionTitle overline="Our invitation" title="Together in grace & prayer" />
          <p className="text-center font-display text-[1.35rem] leading-[1.8] text-foreground/90 sm:text-[1.45rem]">
            In the name of Allah, the Most Gracious, the Most Merciful. With joyful hearts and
            gratitude, our families warmly invite you to share in our happiness and bless the union
            of {couple.groom} and {couple.bride}.
          </p>
          <p className="mt-6 script text-center text-xl text-primary sm:text-2xl">
            {couple.tagline}
          </p>
          <img
            src={ringsVignette}
            alt="Watercolor wedding rings and floral vignette"
            loading="lazy"
            width={1536}
            height={1024}
            className="mx-auto mt-7 w-60 object-contain"
          />
        </Reveal>
      </section>

      {/* Wedding Programme */}
      <section className="relative px-6 pb-16">
        <img
          src={floralDivider}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={2172}
          height={724}
          className="pointer-events-none mx-auto mb-8 w-full max-w-md opacity-80"
        />
        <Reveal>
          <SectionTitle overline="Two days of blessings" title="Wedding Programme" />
        </Reveal>
        <ul className="space-y-4">
          {events.map((ev, i) => (
            <li key={ev.name}>
              <Reveal delay={i * 60}>
                <article className="card-soft press p-5">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-primary/30 text-lg text-primary">
                      {ev.glyph}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[1.75rem] leading-tight sm:text-[1.95rem]">
                        {ev.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-sm">
                        {ev.date} · {ev.day} · {ev.time}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-base text-foreground/85">{ev.venue}</p>
                  <p className="mt-1.5 text-sm italic text-muted-foreground">{ev.note}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* With Best Wishes From */}
      <section className="px-6 pb-16">
        <Reveal>
          <SectionTitle overline="Family blessings" title="With Best Wishes From" />
          <div className="grid gap-4 sm:grid-cols-2">
            {bestWishes.map((elder) => (
              <div key={elder.name} className="card-soft p-6 text-center">
                <p className="font-display text-[1.75rem] leading-tight text-foreground sm:text-[1.95rem]">
                  {elder.name}
                </p>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.22em] text-primary sm:text-sm">
                  {elder.relation}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Reveal>
        <WishLantern />
      </Reveal>

      {/* Venue */}
      <section className="px-6 pb-16">
        <Reveal>
          <SectionTitle overline="Find your way" title="The venue" />
          <div className="card-soft overflow-hidden">
            <div className="relative h-60 w-full bg-secondary/50">
              <iframe
                title={`Google Map location for ${venue.name}`}
                src={venue.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight sm:text-[1.95rem]">
                    {venue.name}
                  </h3>
                  <p className="mt-1 text-base text-muted-foreground">{venue.address}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2.5 text-base text-foreground/90">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <a
                  href={`tel:${venue.contactTel}`}
                  className="underline decoration-primary/40 underline-offset-4 hover:text-primary"
                >
                  Contact No.: {venue.contact}
                </a>
              </div>
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="press mt-5 flex min-h-[50px] items-center justify-center rounded-sm bg-primary px-5 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground sm:text-sm"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Calendar CTA in the thumb zone */}
      <section className="px-6 pb-20">
        <Reveal>
          <div className="card-soft p-6 text-center">
            <p className="script text-xl text-primary sm:text-2xl">Save our date</p>
            <p className="mt-2 text-base text-muted-foreground">
              Add every ceremony to your calendar in one tap.
            </p>
            <button
              type="button"
              onClick={downloadICS}
              className="press mt-5 flex min-h-[52px] w-full items-center justify-center rounded-sm border border-primary/45 bg-secondary text-xs font-medium uppercase tracking-[0.2em] text-foreground sm:text-sm"
            >
              Add to Calendar
            </button>
          </div>
        </Reveal>
      </section>

      <WeddingFooter />
    </main>
  );
}
