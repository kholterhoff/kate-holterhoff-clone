export const site = {
  name: 'Kate Holterhoff',
  url: 'https://kateholterhoff.com',
  description:
    'Kate Holterhoff writes speculative fiction and nonfiction about biology, technology, and the imagination. She is an industry analyst at RedMonk and the author of two books on Victorian fiction and science.',
}

/**
 * Newsletter signup, served by Buttondown (https://buttondown.com/kateholterhoff).
 * Leave `action` empty to hide the signup boxes.
 */
export const newsletter = {
  action: 'https://buttondown.com/api/emails/embed-subscribe/kateholterhoff',
  emailField: 'email',
}

export interface NavItem {
  href: string
  label: string
}

export const navItems: NavItem[] = [
  { href: '/fiction', label: 'Fiction' },
  { href: '/writing', label: 'Writing' },
  { href: '/speaking', label: 'Public Speaking' },
  { href: '/about', label: 'About' },
]
