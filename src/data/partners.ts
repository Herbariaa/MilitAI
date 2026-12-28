export interface PartnerLink {
  label: string;
  href: string;
}

/**
 * Public partner profiles. Entries are added only after the person confirms
 * how they want to be credited (pseudonym, no photo, etc.).
 */
export interface PartnerProfile {
  id: string;
  handle: string;
  displayName: string;
  displayNameZh?: string;
  initials: string;
  roleEn: string;
  roleZh: string;
  affiliationEn: string;
  affiliationZh: string;
  bioEn: string;
  bioZh: string;
  focusEn: string;
  focusZh: string;
  links?: PartnerLink[];
  accent: string;
}

export const partners: PartnerProfile[] = [];
