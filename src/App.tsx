import { Route, Routes, useNavigate } from 'react-router-dom'
import { CalendarWidget } from './components/CalendarWidget'
import { CursorTrail } from './components/CursorTrail'
import { DesktopItems } from './components/DesktopItems'
import { DockItems } from './components/DockItems'
import { CrosswordPage } from './crossword/CrosswordPage'
import type { AppShortcut } from './types'

function DesktopPage() {
  const navigate = useNavigate()

  function openDesktopApp(app: AppShortcut) {
    if (app.id === 'crossword') {
      navigate('/crossword')
      return
    }
    console.log(`Open ${app.label}`)
  }

  return (
    <main className="desktop" aria-label="Desktop">
      <CursorTrail />
      <CalendarWidget />
      <DesktopItems onOpenApp={openDesktopApp} />
      <DockItems />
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
