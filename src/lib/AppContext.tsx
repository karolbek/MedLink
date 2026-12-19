import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { CITIES } from './utils';

type Theme = 'light' | 'dark';

interface AppContextValue {
  city: string;
  setCity: (city: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  theme: Theme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue>({
  city: CITIES[1],
  setCity: () => {},
  searchQuery: '',
  setSearchQuery: () => {},
  theme: 'light',
  toggleTheme: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [city, setCity] = useState<string>(CITIES[1]);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem('medlink-theme') === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('medlink-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <AppContext.Provider value={{ city, setCity, searchQuery, setSearchQuery, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
