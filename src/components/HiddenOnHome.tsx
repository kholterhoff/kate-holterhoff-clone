'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

/** Renders its children everywhere except the homepage. */
export default function HiddenOnHome({ children }: { children: ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>
}
