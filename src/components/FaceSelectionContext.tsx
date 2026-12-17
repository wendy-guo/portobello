import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'

export type FaceSelection = {
  eyes: 'eyes_1' | 'eyes_2' | 'eyes_3' | 'eyes_4' | 'eyes_5'
  hair: 'hair_1' | 'hair_2' | 'hair_3' | 'hair_4' | 'hair_5' | 'hair_6' | 'hair_7'
  bow: 'bow_1' | 'bow_2' | 'bow_3' | 'bow_4' | 'bow_5' | 'bow_6' | 'bow_7'
}

type FaceSelectionContextValue = {
  selection: FaceSelection
  setSelection: Dispatch<SetStateAction<FaceSelection>>
}

const INITIAL_FACE_SELECTION: FaceSelection = {
  eyes: 'eyes_1',
  hair: 'hair_1',
  bow: 'bow_1',
}

const FaceSelectionContext = createContext<FaceSelectionContextValue | null>(null)

export function FaceSelectionProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState(INITIAL_FACE_SELECTION)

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
