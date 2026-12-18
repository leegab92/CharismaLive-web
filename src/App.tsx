import { useMemo } from 'react';
import { CongregationView } from './components/CongregationView';
import { MusicianView } from './components/MusicianView';
import { PresenterConsole } from './components/PresenterConsole';
import type { ScreenMode } from './types/worship';

export function App() {
  const screenMode = useMemo<ScreenMode>(() => {
    const params = new URLSearchParams(window.location.search);
    const val = params.get('screen');
    if (val === 'congregation') return 'congregation';
    if (val === 'musician') return 'musician';
    return 'presenter';
  }, []);

  if (screenMode === 'congregation') {
    return <CongregationView />;
  }
  if (screenMode === 'musician') {
    return <MusicianView />;
  }
  return <PresenterConsole />;
}

export default App;
