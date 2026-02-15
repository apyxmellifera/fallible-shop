// src/app/App.tsx

import Providers from './Providers';
import Router from './Router';

/**
 * Root App component
 */
export default function App() {
  return (
    <Providers>
      <Router />
    </Providers>
  );
}