import { useEffect } from 'react';
import { LANDING_HTML } from './landingHtml';
import { initBioConsciencia } from './bioconscienciaLogic';

export default function App() {
  useEffect(() => {
    const cleanup = initBioConsciencia();
    return () => {
      cleanup();
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: LANDING_HTML }} />;
}
