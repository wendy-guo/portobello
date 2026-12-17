import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { FACE_BASE_IMAGE, FACE_BOW_IMAGES, FACE_EYE_IMAGES, FACE_HAIR_IMAGES } from '../faceAssets'

export type FaceSelection = {
  eyes: 'eyes_1' | 'eyes_2' | 'eyes_3' | 'eyes_4' | 'eyes_5'
  hair: 'hair_1' | 'hair_2' | 'hair_3' | 'hair_4' | 'hair_5' | 'hair_6' | 'hair_7'
  bow: 'bow_1' | 'bow_2' | 'bow_3' | 'bow_4' | 'bow_5' | 'bow_6' | 'bow_7'
}

type FaceSelectionContextValue = {
  selection: FaceSelection
  setSelection: Dispatch<SetStateAction<FaceSelection>>
}

function randomKey<T extends Record<string, string>>(assets: T): keyof T {
  const keys = Object.keys(assets) as (keyof T)[]
  return keys[Math.floor(Math.random() * keys.length)]
}

function createRandomFaceSelection(): FaceSelection {
  return {
    eyes: randomKey(FACE_EYE_IMAGES),
    hair: randomKey(FACE_HAIR_IMAGES),
    bow: randomKey(FACE_BOW_IMAGES),
  }
}

const FaceSelectionContext = createContext<FaceSelectionContextValue | null>(null)

export function FaceSelectionProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState(createRandomFaceSelection)

  useEffect(() => {
    let cancelled = false

    async function updateFavicon() {
      const faviconLink = document.querySelector<HTMLLinkElement>('link[rel~="icon"]')
      if (!faviconLink) return

      const layerSources = [
        FACE_BASE_IMAGE,
        FACE_EYE_IMAGES[selection.eyes],
        FACE_HAIR_IMAGES[selection.hair],
        FACE_BOW_IMAGES[selection.bow],
      ]

      try {
        const layers = await Promise.all(layerSources.map(async (source) => {
          const image = new Image()
          image.src = source
          await image.decode()
          return image
        }))
        if (cancelled) return

        const canvas = document.createElement('canvas')
        canvas.width = 64
        canvas.height = 64
        const context = canvas.getContext('2d')
        if (!context) return

        context.imageSmoothingEnabled = false
        layers.forEach((image) => context.drawImage(image, 0, 0, canvas.width, canvas.height))
        faviconLink.type = 'image/png'
        faviconLink.href = canvas.toDataURL('image/png')
      } catch {
        // Keep the static favicon if a layer cannot be loaded or composited.
      }
    }

    void updateFavicon()
    return () => { cancelled = true }
  }, [selection])

  return (
    <FaceSelectionContext.Provider value={{ selection, setSelection }}>
      {children}
    </FaceSelectionContext.Provider>
  )
}

export function useFaceSelection() {
  const context = useContext(FaceSelectionContext)
  if (!context) throw new Error('useFaceSelection must be used inside FaceSelectionProvider')
  return context
}
