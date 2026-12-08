import { createContext, useContext, useState, type ReactNode } from 'react';
interface JourneyState { watched: string[]; markWatched: (id: string) => void; }
const JourneyContext = createContext<JourneyState>({ watched: [], markWatched: () => {} });
export function JourneyProvider({ children }: { children: ReactNode }) {
 const [watched,setWatched] = useState<string[]>(() => (localStorage.getItem('barshaflix-progress') || '').split(',').filter(Boolean));
 const markWatched = (id: string) => setWatched(prev => { const next = [...new Set([...prev,id])]; localStorage.setItem('barshaflix-progress',next.join(',')); return next; });
 return <JourneyContext.Provider value={{watched,markWatched}}>{children}</JourneyContext.Provider>;
}
export const useJourney = () => useContext(JourneyContext);
