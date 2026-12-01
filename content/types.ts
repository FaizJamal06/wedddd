/**
 * The content schema. Keep this file when swapping weddings: replace content/wedding.ts and
 * content/guests.csv, and the type checker tells you what's missing.
 */
import type { PaletteKey } from '../lib/theme';

export type Lang = 'en' | 'hi' | 'ta' | 'ar';

/** Localised text. English is required, other languages fall back to it. */
export type L = { en: string } & Partial<Record<Exclude<Lang, 'en'>, string>>;

export interface Person {
  name: L;
  parents: L;
}

export interface Place {
  name: L;
  address: L;
  lat: number;
  lng: number;
}

export type Fabric = 'silk' | 'cotton' | 'brocade';

export interface WeddingEvent {
  /** Stable id, also used in guests.csv. Lowercase letters, digits, dashes. */
  key: string;
  name: L;
  /** ISO 8601 with offset, e.g. 2027-02-20T17:30:00+05:30. */
  start: string;
  end: string;
  venue: Place;
  /** Fabric chips (decorative; the note carries the meaning for screen readers). */
  dressCode: { note: L; swatches: { c: string; fabric: Fabric }[] };
  palette: PaletteKey;
  notes?: L;
}

export interface StoryChapter {
  title: L;
  caption: L;
  when: L;
  /** Asset slot id, e.g. story.ch1 → /public/assets/story/ch1.avif */
  slot: string;
}

export interface Wedding {
  site: {
    /** Absolute URL of the deployed site, used for share links and OG tags. */
    url: string;
    title: L;
    description: L;
  };
  /** IANA zone the times are shown in, e.g. Asia/Kolkata. */
  timezone: string;
  defaultLang: Lang;
  languages: Lang[];
  couple: {
    partner1: Person;
    partner2: Person;
    /** Two initials shown in the monogram, e.g. ["A", "M"]. */
    initials: [string, string];
  };
  /** Event key the countdown and the save-the-date point at. */
  mainEventKey: string;
  /** The date itself comes from the main event, formatted per language. `sentOn` (ISO date) is when the invitations
   *  went out: the countdown's progress arc runs from it to the main event. */
  saveTheDate: { city: L; sentOn: string };
  story: StoryChapter[];
  events: WeddingEvent[];
  travel: {
    arrivals: { label: L; lat: number; lng: number }[];
    stay: L;
    parking: L;
    /** The boarding pass (scene 10). */
    shuttle: { line: L; from: L; fromAlt: L; to: L; toAlt: L; dates: L; runs: L; pickup: L; admit: L };
    /** The brass key tag. `code` is what guests quote when booking. */
    hotel: { name: L; code: string; held: L };
  };
  faq: { q: L; a: L }[];
  blessings: { intro: L; seeds: L[]; registryUrl?: string };
  rsvp: {
    kind: 'mock' | 'sheets' | 'formspree';
    /** Apps Script web-app URL (sheets) or form endpoint (formspree). Unused for mock. */
    endpoint?: string;
    /** ISO date. */
    deadline: string;
    /** Largest party one reply can bring, including the guest. */
    maxParty: number;
    /** Dietary chips offered on the form; free text covers the rest. */
    diets: L[];
  };
  music: { src: string };
  /** UI copy. `{name}`-style placeholders are filled at render time. */
  strings: Record<UiKey, L>;
}

export type UiKey =
  | 'tapToOpen' | 'skipIntro' | 'gettingMarried' | 'scroll' | 'nameJoin'
  | 'dear' | 'dearFallback' | 'welcomeBody'
  | 'storyTitle' | 'saveTheDate' | 'scratchHint' | 'reveal'
  | 'countdownTitle' | 'days' | 'hours' | 'minutes' | 'seconds' | 'countdownAria' | 'todayWeCelebrate' | 'thankYou'
  | 'cdFar' | 'cdMonths' | 'cdWeeks' | 'cdSleeps' | 'cdSoon'
  | 'celebrationsTitle' | 'dressCode' | 'venueTitle' | 'openMaps' | 'showLiveMap'
  | 'travelTitle' | 'stay' | 'parking' | 'faqTitle'
  | 'boardingPass' | 'from' | 'to' | 'dates' | 'runs' | 'pickup' | 'admit' | 'bookingCode'
  | 'blessingsTitle' | 'rsvpTitle' | 'finaleLine' | 'share'
  | 'rsvpBy' | 'yourName' | 'yourReply' | 'accept' | 'decline' | 'whichEvents' | 'party' | 'fewer' | 'more'
  | 'dietary' | 'dietOther' | 'note' | 'send' | 'errName' | 'errReply' | 'errEvents' | 'sending' | 'received' | 'sendFailed'
  | 'musicOn' | 'musicOff' | 'language';

/** One row of content/guests.csv after validation. */
export interface Guest {
  slug: string;
  /** display_name: used in the greeting ("Dear {name},") whenever the page isn't in the guest's own language. */
  name: string;
  /** display_name_local: the name in the guest's own script, used when the page is in their `lang`. */
  nameLocal?: string;
  /** Link-preview title, e.g. "For the Sharma Family". Falls back to name. */
  shareTitle: string;
  events: string[];
  lang?: Lang;
}
