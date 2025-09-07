import React from 'react';
import Routes from './Routes';
import { ThemeProvider } from './components/ui/Header';

function App() {
  return (
    <ThemeProvider>
      <Routes />
    </ThemeProvider>
  );
}

export default App;