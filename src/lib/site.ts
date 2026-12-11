import { summary } from '@/content/bio'

export const site = {
  name: 'Kate Holterhoff',
  url: 'https://kateholterhoff.com',
  description: summary,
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
  { href: '/publications', label: 'Publications' },
  { href: '/speaking', label: 'Public Speaking' },
  { href: '/about', label: 'About' },
]
