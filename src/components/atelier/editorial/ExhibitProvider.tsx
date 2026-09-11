'use client';
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
export type Selection = {kind: 'project' | 'experience' | 'notebook'; id: string};
const ExhibitDialog = dynamic(() => import('./ExhibitDialog'), { ssr: false });
const Context = createContext<{ open: boolean; show: (selection: Selection) => void }>({open: false, show: () => {}});
export function ExhibitProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const show = useCallback((value: Selection) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelection(value);
  }, []);
  return <Context.Provider value={{open: selection !== null, show}}>
    {children}
    {selection && <ExhibitDialog selection={selection} onClose={() => setSelection(null)} opener={opener} />}
  </Context.Provider>;
}
export const useExhibit = () => useContext(Context);
