// Minimal SVG icons (inline, zero JS dependency)
const social = {
  facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.663 9.129 8.553 9.879v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.186 2.238.186v2.463h-1.256c-1.253 0-1.481.582-1.481 1.378v1.476h2.773l-0.423 2.573h-2.35v6.987C18.337 21.129 22 16.991 22 12z"/></svg>`,
  instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="currentColor" stroke-width="2"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm0 0"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>`,
  youtube: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.488C23.167 4.988 19.737 3 12 3S10.833 4.988 10.502 6.488C9.875 7.784 9.54 10.008 9.54 12c0 1.992.335 4.216.962 5.512C10.833 19.012 14.263 21 12 21s1.167-1.988 1.498-3.488C14.125 16.216 14.46 13.992 14.46 12c0-1.992-.335-4.216-.962-5.512zM11.043 9.062l4.726 2.946L11.043 14.94z"/></svg>`,
  spotify: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 6.625 5.373 12 12 12s12-5.374 12-12c0-6.627-5.373-12-12-12zm3.597 12.83c-.195.391-.586.781-1.171 1.171-.586.586-1.172 1.172-1.758 1.758-.586.39-.977.977-1.367 1.562-.781.976-1.758 1.757-2.733 2.343-.977.782-1.758 1.562-2.929 2.148-.781.39-1.367.781-1.953 1.171-.782.586-1.171.977-1.562 1.367-.586.586-.977.781-1.367 1.171-.39.391-.586.586-.977.781l-1.171.781c-.977.781-1.953 1.171-3.125 1.367V9.803c1.172-.195 2.148-.586 3.125-1.172l.39-.39c.391-.39.586-.781.977-1.172.586-.586.977-1.172 1.562-1.562.977-.586 1.758-1.172 2.734-1.563 1.172-.586 1.953-1.367 2.929-1.953.39-.39.781-.781 1.171-1.367.391-.391.781-.586 1.171-.977.586-.586.977-1.172 1.367-1.758.195-.39.586-.781.781-1.172l.781-1.172c.586-.781 1.171-1.562 1.953-2.148C14.461 2.949 15.243 2.167 16.23 1.384c.977-.781 1.953-1.367 2.929-1.758.391-.195.781-.586 1.172-.781v6.289c-.39.195-.781.39-1.171.781-.391.39-.586.781-.977 1.171-.586.586-.781 1.172-1.367 1.758-.391.39-.781.977-1.171 1.367-.39.586-.586.781-1.172 1.172-.586.39-1.172.586-1.758 1.171-.391.39-.781.586-1.172.977-.39.391-.586.976-.781 1.367-.195.586-.391 1.171-.586 1.757-.195.39-.39.781-.586 1.171z"/></svg>`,
};

const nav = [
  {
    label: 'ABOUT',
    href: '#about-star-magic',
    sub: ['What Is Star Magic?', 'About Jerry Sargeant', 'The Star Magic Foundation', 'The Ripple Effect'],
  },
  {
    label: 'INFINITY',
    href: '#infinity-members',
    sub: ['Infinity Membership', 'Meditations Library', 'Meditation Playlists', 'Light Language', 'Mystery School', 'Ascension Nutrition', 'Quantum Yoga', 'Exercise & Movement', 'Remote Healing Videos', 'Infinity Guide', 'Infinity Membership Bonuses', 'Workshop Resources'],
  },
  {
    label: 'EVENTS',
    href: '#attend-an-event',
    sub: ['All Events', 'Online Workshop', 'In-person Workshops', 'Training Events', 'Group Healing Experiences', 'Infinity Events', 'Country', 'Free Events'],
  },
  {
    label: 'TRAINING',
    href: '#training',
    sub: ['Introductory Healing Training', 'Nest Training', 'Facilitator Training Level 1', 'Facilitator Training Level 2', 'Facilitator Training Level 3', 'Facilitator Resources', 'The Cosmic Grandfathers'],
  },
  {
    label: 'HEAL & TRANSFORM',
    href: '#healing-sessions',
    sub: ['Remote Healing', 'Life Coaching', 'Star Magic For Business'],
  },
  {
    label: 'EXPLORE',
    href: '#testimonial',
    sub: ['Transformation Stories', 'Shop', 'Videos & Teachings', 'Blog and Articles'],
  },
];

const exploreGrid = [
  { label: 'About Jerry Sargeant', href: '#about-jerry-sargeant' },
  { label: 'Ophiuchus Healing Center', href: 'https://ophiuchushealingcenter.com/' },
  { label: 'Explore Free Resources', href: '#category-blog' },
  { label: 'Private remote healing', href: '#healing-sessions' },
  { label: 'Community & Live Connection', href: '#attend-an-event' },
];

const supportLinks = [
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact us', href: '#contact' },
  { label: 'Privacy Policy', href: '#privacy-policy' },
  { label: 'Terms & Conditions', href: '#terms-and-conditions' },
  { label: 'Cancellation Policy', href: '#cancellation-policy' },
];

export { social, nav, exploreGrid, supportLinks };
