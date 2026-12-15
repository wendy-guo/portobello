import type { DesktopPosition } from '../types'

type Size = { width: number; height: number }
type Point = { x: number; y: number }

export function getClampedDesktopPosition(
  pointer: Point,
  grabOffset: Point,
  itemSize: Size,
  viewportSize: Size,
): DesktopPosition {
  const maxX = Math.max(0, viewportSize.width - itemSize.width)
  const maxY = Math.max(0, viewportSize.height - itemSize.height)

  return {
    x: Math.min(Math.max(pointer.x - grabOffset.x, 0), maxX) / Math.max(1, viewportSize.width),
    y: Math.min(Math.max(pointer.y - grabOffset.y, 0), maxY) / Math.max(1, viewportSize.height),
  }
}

export function swapItemsById<T extends { id: string }>(items: T[], sourceId: string, targetId: string): T[] {
  if (sourceId === targetId) return items

  const sourceIndex = items.findIndex((item) => item.id === sourceId)
  const targetIndex = items.findIndex((item) => item.id === targetId)
  if (sourceIndex < 0 || targetIndex < 0) return items

  const next = [...items]
  ;[next[sourceIndex], next[targetIndex]] = [next[targetIndex], next[sourceIndex]]
  return next
}
