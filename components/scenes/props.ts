import type { WeddingEvent } from '@/content/types';

/** What every scene body receives from Invitation.tsx. */
export interface SceneProps {
  /** Only the events this guest is invited to (all of them on the main page). */
  events: WeddingEvent[];
  /** The event Save the Date, the countdown and the venue point at: the main event, or the guest's first one. */
  main: WeddingEvent;
  toName?: string;
}
