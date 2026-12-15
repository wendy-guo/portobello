import linkedinIcon from './assets/linkedin.png'
import githubIcon from './assets/github.png'
import mailIcon from './assets/mail.png'
import fileIcon from './assets/file.png'
import type { AppShortcut, DesktopPosition } from './types'

export const DOCK_APPS: AppShortcut[] = [
  { id: 'linkedin', label: 'LinkedIn', icon: linkedinIcon, url: 'https://www.linkedin.com/in/wny-guo/' },
  { id: 'mail', label: 'Mail', icon: mailIcon, url: 'mailto:wendy.guo@live.com' },
  { id: 'github', label: 'GitHub', icon: githubIcon, url: 'https://github.com/wendy-guo' },
]

export const DESKTOP_ITEMS: AppShortcut[] = [
  { id: 'resume', label: 'resume.pdf', icon: fileIcon },
  { id: 'crossword', label: 'crossword', icon: mailIcon },
]

export const INITIAL_DESKTOP_POSITIONS: Record<string, DesktopPosition> = {
  resume: { x: 0.345, y: 0.392 },
  crossword: { x: 0.543, y: 0.53 },
}
