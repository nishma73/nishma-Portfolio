import React, { useState } from 'react';
import { CursorContext } from './cursorContextDef';
import type { NavTargetRect } from './cursorContextDef';

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [navTarget, setNavTargetState] = useState<NavTargetRect | null>(null);

  const setNavTarget = (target: NavTargetRect | null) => {
    setNavTargetState(target);
  };

  return (
    <CursorContext.Provider
      value={{
        navTarget,
        setNavTarget,
        activeNavLabel: navTarget?.label || null,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
};
