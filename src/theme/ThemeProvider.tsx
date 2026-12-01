"use client";

import React, { createContext, ReactNode, useContext } from 'react';
import { theme } from './theme';

type Theme = typeof theme;
const ThemeContext = createContext<Theme>(theme);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
