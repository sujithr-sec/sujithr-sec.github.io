export const SITE = {
  name: 'Sujith R',
  title: 'Sujith R: security, space, physics and computing',
  description: 'Notes on hacking, space, physics and computing by Sujith R, a Security Engineer and ethical hacker.',
  url: 'https://sujithr-sec.github.io',
  github: 'https://github.com/sujithr-sec',
  linkedin: 'https://www.linkedin.com/in/sujith-r-2164b0247/',
  email: 'jerinsujith23@gmail.com', // public
  quote: '“The most certain way to succeed is always to try just one more time.”',
  quoteBy: '— Thomas A. Edison',
  homePosts: 5, // how many recent posts Home shows
  showDrafts: true, // true: drafts appear with a Draft label. false: drafts are left out of the site.
};

// One line per topic. labOnly: posts must confirm they cover only your own lab or legal practice platforms.
export const TOPICS: Record<string, { labOnly?: boolean }> = {
  Hacking: { labOnly: true },
  Space: {},
  Physics: {},
  Computing: {},
  Books: {},
};
