import { createContext, useContext } from 'react';

export interface NavTargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
  label: string;
}

export interface CursorContextType {
  navTarget: NavTargetRect | null;
  setNavTarget: (target: NavTargetRect | null) => void;
  activeNavLabel: string | null;
}

export const CursorContext = createContext<CursorContextType>({
  navTarget: null,
  setNavTarget: () => {},
  activeNavLabel: null,
});

export const useCursor = () => useContext(CursorContext);
