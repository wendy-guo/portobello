import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { AboutMeWindow } from './components/AboutMeWindow'
import { CursorTrail } from './components/CursorTrail'
import { DesktopItems } from './components/DesktopItems'
import { DockItems } from './components/DockItems'
import { FaceSelectionProvider } from './components/FaceSelectionContext'
import { MirrorMirrorWindow } from './components/MirrorMirrorWindow'
import { CrosswordPage } from './crossword/CrosswordPage'
import type { AppShortcut, WindowOrigin } from './types'

function DesktopPage() {
  const navigate = useNavigate()
  const [aboutMeOpen, setAboutMeOpen] = useState(false)
  const [mirrorMirrorOpen, setMirrorMirrorOpen] = useState(false)
  const [aboutMeOrigin, setAboutMeOrigin] = useState<WindowOrigin | null>(null)
  const [mirrorMirrorOrigin, setMirrorMirrorOrigin] = useState<WindowOrigin | null>(null)

  function openDesktopApp(app: AppShortcut, origin: WindowOrigin) {
    if (app.id === 'crossword') {
      navigate('/crossword')
      return
    }
    if (app.id === 'about-me') {
      setAboutMeOrigin(origin)
      setAboutMeOpen(true)
      return
    }
    if (app.id === 'mirror-mirror') {
      setMirrorMirrorOrigin(origin)
      setMirrorMirrorOpen(true)
      return
    }
    console.log(`Open ${app.label}`)
  }

  return (
    <FaceSelectionProvider>
      <main className="desktop" aria-label="Desktop">
        <CursorTrail />
        <DesktopItems onOpenApp={openDesktopApp} />
        <DockItems />
        {aboutMeOpen && aboutMeOrigin && (
          <AboutMeWindow origin={aboutMeOrigin} onClose={() => setAboutMeOpen(false)} />
        )}
        {mirrorMirrorOpen && mirrorMirrorOrigin && (
          <MirrorMirrorWindow origin={mirrorMirrorOrigin} onClose={() => setMirrorMirrorOpen(false)} />
        )}
      </main>
    </FaceSelectionProvider>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<DesktopPage />} />
      <Route path="/crossword" element={<CrosswordPage />} />
    </Routes>
  )
}

export default App
