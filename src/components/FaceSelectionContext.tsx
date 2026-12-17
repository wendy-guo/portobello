import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { FACE_BOW_IMAGES, FACE_EYE_IMAGES, FACE_HAIR_IMAGES } from '../faceAssets'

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
