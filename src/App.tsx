import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { AboutMeWindow } from './components/AboutMeWindow'
import { CursorTrail } from './components/CursorTrail'
import { DesktopItems } from './components/DesktopItems'
import { DockItems } from './components/DockItems'
import { CrosswordPage } from './crossword/CrosswordPage'
import type { AppShortcut } from './types'

function DesktopPage() {
  const navigate = useNavigate()
  const [aboutMeOpen, setAboutMeOpen] = useState(false)

  function openDesktopApp(app: AppShortcut) {
    if (app.id === 'crossword') {
      navigate('/crossword')
      return
    }
    if (app.id === 'about-me') {
      setAboutMeOpen(true)
      return
    }
    console.log(`Open ${app.label}`)
  }

  return (
    <main className="desktop" aria-label="Desktop">
      <CursorTrail />
      <DesktopItems onOpenApp={openDesktopApp} />
      <DockItems />
      {aboutMeOpen && <AboutMeWindow onClose={() => setAboutMeOpen(false)} />}
    </main>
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
