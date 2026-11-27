/** Single place to edit identity + links. No email is invented here. */

export const site = {
  name: 'Yash Bharti',
  role: 'AI/ML Student • Developer • Builder • Experimenter • Tech Lead',
  positioning: 'Building things with AI, code and curiosity. Tech Lead for AWS Student Builder Group.',
  heroLines: ['I BUILD THINGS', 'WITH CODE, AI', '& CURIOSITY.'],
  heroSupport:
    'AI/ML student, developer and experimental builder exploring ideas that turn into real products. Tech Lead for AWS Student Builder Group.',

  /** 
   * Real contact address (VITE_CONTACT_EMAIL still overrides at build
   * time). Used by the contact form, the mailto fallback and the
   * terminal readout.
   */
  email: import.meta.env.VITE_CONTACT_EMAIL ?? 'yashb4092@gmail.com',

  socials: [
    { label: 'GitHub', href: 'https://github.com/programeryashu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yash-bharti-354aa4384' },
    { label: 'Instagram', href: 'https://www.instagram.com/yash_bharti2007' },
    { label: 'WhatsApp', href: 'https://wa.me/9625017921' },
  ],

  /** low-effort to update, per spec */
  currentlyExploring: [
    'AI Agents',
    'LLMs',
    'Computer Vision',
    'Local AI',
    'Full Stack Development',
    '3D Web Experiences',
    'Knowledge Systems',
  ],
}