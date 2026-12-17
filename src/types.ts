import type { ComponentType } from 'react'

export type AppShortcut = {
  id: string
  label: string
  icon: string | ComponentType
  url?: string
}

export type WindowOrigin = {
  left: number
  top: number
  width: number
  height: number
}

export type DesktopPosition = {
  x: number
  y: number
}
