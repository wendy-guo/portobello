import { useEffect, useState } from 'react'
import { DesktopItems } from './components/DesktopItems'
import { DockItems } from './components/DockItems'
import { CrosswordPage } from './crossword/CrosswordPage'
import type { AppShortcut } from './types'

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const syncPathname = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', syncPathname)
    return () => window.removeEventListener('popstate', syncPathname)
  }, [])

  function openDesktopApp(app: AppShortcut) {
    if (app.id === 'crossword') {
      window.history.pushState({}, '', '/crossword')
      setPathname('/crossword')
      return
    }
    console.log(`Open ${app.label}`)
  }

  if (pathname === '/crossword') return <CrosswordPage />

  return (
    <main className="desktop" aria-label="Desktop">
      <DesktopItems onOpenApp={openDesktopApp} />
      <DockItems />
    </main>
  )
}

export default App
