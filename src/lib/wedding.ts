export const couple = {
  groom: "Mohd. Azeem Khan",
  groomFather: "S/o Mohd. Dilshaad Khan",
  bride: "Shifa Khan",
  brideFather: "D/o Masood Khan",
  shortNames: "Azeem & Shifa",
  tagline: "Two hearts united in faith and love",
  dateLabel: "Friday, 18 December 2026",
  dateRangeLabel: "18–19 December 2026",
  weddingISO: "2026-12-18T20:30:00+05:30",
};

export type WeddingEvent = {
  name: string;
  glyph: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  note: string;
};

export const events: WeddingEvent[] = [
  {
    name: "Barat",
    glyph: "✦",
    date: "18 Dec 2026",
    day: "Friday",
    time: "7:00 PM",
    venue: "Nindura, Colonel Ganj, Gonda, (U.P.) 271502",
    note: "Arrival of the Barat and warm family welcome.",
  },
  {
    name: "Nikah",
    glyph: "☾",
    date: "18 Dec 2026",
    day: "Friday",
    time: "8:30 PM",
    venue: "Nindura, Colonel Ganj, Gonda, (U.P.) 271502",
    note: "Sacred Nikah ceremony, duas, and wedding feast.",
  },
  {
    name: "Bidai (Rukhsati)",
    glyph: "❖",
    date: "19 Dec 2026",
    day: "Saturday",
    time: "8:30 PM",
    venue: "Nindura, Colonel Ganj, Gonda, (U.P.) 271502",
    note: "Heartfelt farewell and prayers for a blessed new beginning.",
  },
];

export const bestWishes = [
  {
    name: "Nasiruddin Khan",
    relation: "Dada",
  },
  {
    name: "Toufique Khan",
    relation: "Nana",
  },
];

export const venue = {
  name: "Nindura",
  address: "Colonel Ganj, Gonda, (U.P.) 271502",
  shortPlace: "Nindura, Gonda (U.P.)",
  contact: "+91 85828 35893",
  contactTel: "+918582835893",
  mapsUrl: "https://maps.app.goo.gl/bc9Vc1MS86st3H2i7",
  embedUrl: "https://www.google.com/maps?q=27.1842346,81.6908569&z=16&output=embed",
};

export const weddingSong = {
  title: "Teri Nazron Ke Sadke",
  artist: "Wajhi Farooki & Tarun Sharma",
  youtubeId: "4SS5f1eHeU4",
  youtubeUrl: "https://www.youtube.com/watch?v=4SS5f1eHeU4",
};

export const WEDDING_MUSIC_PLAY_EVENT = "wedding-music:play";

export function triggerWeddingMusicPlay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(WEDDING_MUSIC_PLAY_EVENT));
  }
}

function icsStamp(d: Date) {
  return `${d.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;
}

export function buildICS() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mohd. Azeem Khan & Shifa Khan//Wedding//EN",
  ];
  const starts: Record<string, string> = {
    Barat: "2026-12-18T19:00:00+05:30",
    Nikah: "2026-12-18T20:30:00+05:30",
    "Bidai (Rukhsati)": "2026-12-19T20:30:00+05:30",
  };
  for (const ev of events) {
    const start = new Date(starts[ev.name] ?? couple.weddingISO);
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    const uidSlug = ev.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${uidSlug}-azeem-shifa@wedding`,
      `DTSTAMP:${icsStamp(new Date())}`,
      `DTSTART:${icsStamp(start)}`,
      `DTEND:${icsStamp(end)}`,
      `SUMMARY:${ev.name} | ${couple.groom} & ${couple.bride}`,
      `LOCATION:${ev.venue}`,
      `DESCRIPTION:${ev.note}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadICS() {
  const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "azeem-shifa-wedding.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
