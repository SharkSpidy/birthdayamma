import { useState } from 'react';
import Journey from './views/Journey';
import CakeView from './views/CakeView';

type View = 'journey' | 'cake';

export default function App() {
  const [view, setView] = useState<View>('journey');

  return view === 'journey' ? (
    <Journey onNavigate={() => setView('cake')} />
  ) : (
    <CakeView />
  );
}
