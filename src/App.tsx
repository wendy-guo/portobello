import { useRef, useState } from 'react'
import { AboutMeWindow } from './components/AboutMeWindow'
import { CursorTrail } from './components/CursorTrail'
import { DesktopItems } from './components/DesktopItems'
import { DockItems } from './components/DockItems'
import { FaceSelectionProvider } from './components/FaceSelectionContext'
import { MirrorMirrorWindow } from './components/MirrorMirrorWindow'
import type { AppShortcut, WindowOrigin } from './types'

function DesktopPage() {
  const nextWindowZIndex = useRef(21)
  const [aboutMeWindow, setAboutMeWindow] = useState<{ origin: WindowOrigin; zIndex: number } | null>(null)
  const [mirrorMirrorWindow, setMirrorMirrorWindow] = useState<{ origin: WindowOrigin; zIndex: number } | null>(null)

  function getNextWindowZIndex() {
    const zIndex = nextWindowZIndex.current
    nextWindowZIndex.current += 1
    return zIndex
  }

  function openDesktopApp(app: AppShortcut, origin: WindowOrigin) {
    if (app.id === 'about-me') {
      setAboutMeWindow({ origin, zIndex: getNextWindowZIndex() })
      return
    }
    if (app.id === 'mirror-mirror') {
      setMirrorMirrorWindow({ origin, zIndex: getNextWindowZIndex() })
      return
    }
    console.log(`Open ${app.label}`)
  }

  function bringWindowToFront(windowId: 'about-me' | 'mirror-mirror') {
    const zIndex = getNextWindowZIndex()
    if (windowId === 'about-me') {
      setAboutMeWindow((current) => current && { ...current, zIndex })
    } else {
      setMirrorMirrorWindow((current) => current && { ...current, zIndex })
    }
  }

  return (
    <FaceSelectionProvider>
      <main className="desktop" aria-label="Desktop">
        <CursorTrail />
        <DesktopItems onOpenApp={openDesktopApp} />
        <DockItems />
        {aboutMeWindow && (
          <AboutMeWindow
            origin={aboutMeWindow.origin}
            zIndex={aboutMeWindow.zIndex}
            onActivate={() => bringWindowToFront('about-me')}
            onClose={() => setAboutMeWindow(null)}
          />
        )}
        {mirrorMirrorWindow && (
          <MirrorMirrorWindow
            origin={mirrorMirrorWindow.origin}
            zIndex={mirrorMirrorWindow.zIndex}
            onActivate={() => bringWindowToFront('mirror-mirror')}
            onClose={() => setMirrorMirrorWindow(null)}
          />
        )}
      </main>
    </FaceSelectionProvider>
  )
}

function App() {
  return <DesktopPage />
}

export default App
