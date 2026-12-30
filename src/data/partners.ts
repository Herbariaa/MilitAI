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

export const partners: PartnerProfile[] = [
  {
    id: 'linox',
    handle: 'linox1953',
    displayName: 'Linox',
    displayNameZh: 'Linox',
    initials: 'LX',
    roleEn: 'Partner / Contributor',
    roleZh: '伙伴 / 贡献者',
    affiliationEn: 'Sichuan University · Computer Science and Technology (Undergraduate)',
    affiliationZh: '四川大学 · 计算机科学与技术 · 本科在读',
    bioEn:
      'Linox is an undergraduate studying Computer Science and Technology at Sichuan University. He is Herbariaa’s brother and a partner of MilitAI, contributing to open-source experiments and evaluation.',
    bioZh:
      'Linox 是四川大学计算机科学与技术专业本科生，Herbariaa 的弟弟，也是 MilitAI 的伙伴，参与开源实验与评测。',
    focusEn: 'LLM fine-tuning, software engineering and open-source collaboration',
    focusZh: 'LLM 微调、软件工程与开源协作',
    links: [
      { label: 'Blog', href: 'https://blog.doublehighc.top' },
      { label: 'GitHub', href: 'https://github.com/linox1953' },
    ],
    accent: '#38bdf8',
  },
];
