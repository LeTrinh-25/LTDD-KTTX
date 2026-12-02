import React, { createContext, useContext, useMemo, useState } from 'react';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [savedEventIds, setSavedEventIds] = useState([]);

  const toggleSavedEvent = (eventId) => {
    setSavedEventIds((currentIds) => (
      currentIds.includes(eventId)
        ? currentIds.filter((id) => id !== eventId)
        : [...currentIds, eventId]
    ));
  };

  const value = useMemo(() => ({ savedEventIds, toggleSavedEvent }), [savedEventIds]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}
