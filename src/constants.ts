import linkedinIcon from './assets/linkedin.png'
import githubIcon from './assets/github.png'
import mailIcon from './assets/mail.png'
import fileIcon from './assets/file.png'
import mirrorMirrorIcon from './assets/face/mirror_mirror.png'
import { Face } from './components/Face'
import type { AppShortcut, DesktopPosition } from './types'

export const DOCK_APPS: AppShortcut[] = [
  { id: 'linkedin', label: 'LinkedIn', icon: linkedinIcon, url: 'https://www.linkedin.com/in/wny-guo/' },
  { id: 'mail', label: 'Mail', icon: mailIcon, url: 'mailto:wendy.guo@live.com' },
  { id: 'github', label: 'GitHub', icon: githubIcon, url: 'https://github.com/wendy-guo' },
]

export const DESKTOP_ITEMS: AppShortcut[] = [
  { id: 'resume', label: 'resume.pdf', icon: fileIcon },
  { id: 'crossword', label: 'crossword', icon: mailIcon },
  { id: 'about-me', label: 'about me', icon: Face },
  { id: 'mirror-mirror', label: 'mirror mirror', icon: mirrorMirrorIcon },
]

export const INITIAL_DESKTOP_POSITIONS: Record<string, DesktopPosition> = {
  resume: { x: 0.389, y: 0.409 },
  crossword: { x: 0.474, y: 0.484 },
  'about-me': { x: 0.451, y: 0.281 },
  'mirror-mirror': { x: 0.56, y: 0.36 },
}

export const ABOUT_ME_WINDOW_COLORS = {
  content: '#FB9EC3',
  topBar: '#F3AFC6',
  lowlight: '#E4689A',
  highlight: '#F3BBCE',
}
