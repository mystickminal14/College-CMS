export interface EventModel {
  eventId?: number;
  eventName?: string;
  eventType?: string;
  summary?: string;
  description?: string;
  location?: string;
  eventFiles?: string;
  colorCode?: string;
  organizedBy?: string;
  organizerName?: string;
  organizerMobile?: string;
  organizerEmail?: string;
  eventContactName?: string;
  eventContactMobile?: string;
  eventContactEmail?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  status?: string;
  /** where the event comes from: the college calendar (Edusys) or Evolve (LBEF Evolve Passport) */
  source?: "edusys" | "evolve";
  /** Evolve category name (sets the colour, see config/eventColors.ts) */
  category?: string;
  /** Evolve category icon name */
  categoryIcon?: string;
  eventCode?: string;
}
