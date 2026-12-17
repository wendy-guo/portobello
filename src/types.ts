import type { ComponentType } from 'react'

export type AppShortcut = {
  id: string
  label: string
  icon: string | ComponentType
  url?: string
}

export type DesktopPosition = {
  x: number
  y: number
}
