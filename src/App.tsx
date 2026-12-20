import { useMemo } from 'react';
import { CongregationView } from './components/CongregationView';
import { MusicianView } from './components/MusicianView';
import { PresenterConsole } from './components/PresenterConsole';
import { ProjectorView } from './components/ProjectorView';
import type { ScreenMode } from './types/worship';

export function App() {
  const screenMode = useMemo<ScreenMode>(() => {
    const params = new URLSearchParams(window.location.search);
    const val = params.get('screen');
    if (val === 'congregation') return 'congregation';
    if (val === 'musician') return 'musician';
    if (val === 'projector') return 'projector';
    return 'presenter';
  }, []);

  if (screenMode === 'congregation') {
    return <CongregationView />;
  }
  if (screenMode === 'musician') {
    return <MusicianView />;
  }
  if (screenMode === 'projector') {
    return <ProjectorView />;
  }
  return <PresenterConsole />;
}

export default App;
