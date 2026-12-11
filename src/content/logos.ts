/**
 * Logos for outlets with no book or journal cover to show, saved in public/logos/.
 * `background` is for logos drawn to sit on a color (white otherwise).
 */
export interface Logo {
  src: string
  background?: string
}

export const logos = {
  chronicle: { src: '/logos/chronicle-of-higher-education.png' },
  cssTricks: { src: '/logos/css-tricks.png' },
  dhq: { src: '/logos/digital-humanities-quarterly.png' },
  eltPress: { src: '/logos/elt-press.png' },
  josotl: { src: '/logos/josotl.png' },
  jvc: { src: '/logos/journal-of-victorian-culture.png' },
  medium: { src: '/logos/medium.svg' },
  ncgs: { src: '/logos/nineteenth-century-gender-studies.png' },
  nebo: { src: '/logos/nebo.svg', background: '#1f2428' },
  oxfordBibliographies: { src: '/logos/oxford-bibliographies.svg', background: '#7b1e1e' },
  romanticIllustrationNetwork: { src: '/logos/romantic-illustration-network.png' },
  sshm: { src: '/logos/sshm.png' },
  v21: { src: '/logos/v21.png' },
  victorianNetwork: { src: '/logos/victorian-network.png' },
} satisfies Record<string, Logo>

export type LogoId = keyof typeof logos
