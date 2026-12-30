import { useMemo } from 'react';
import { CongregationView } from './components/CongregationView';
import { LowerThirdView } from './components/LowerThirdView';
import { MusicianView } from './components/MusicianView';
import { PresenterConsole } from './components/PresenterConsole';
import { ProjectorView } from './components/ProjectorView';
import { StageView } from './components/StageView';
import type { ScreenMode } from './types/worship';

type ViewMode = ScreenMode | 'stage' | 'lower-third';

export function App() {
  const viewMode = useMemo<ViewMode>(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    if (viewParam === 'stage') return 'stage';
    if (viewParam === 'lower-third') return 'lower-third';

    const screenParam = params.get('screen');
    if (screenParam === 'congregation') return 'congregation';
    if (screenParam === 'musician') return 'musician';
    if (screenParam === 'projector') return 'projector';
    return 'presenter';
  }, []);

  if (viewMode === 'stage') {
    return <StageView />;
  }
  if (viewMode === 'lower-third') {
    return <LowerThirdView />;
  }
  if (viewMode === 'congregation') {
    return <CongregationView />;
  }
  if (viewMode === 'musician') {
    return <MusicianView />;
  }
  if (viewMode === 'projector') {
    return <ProjectorView />;
  }
  return <PresenterConsole />;
}

export default App;
