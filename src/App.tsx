import { useState } from 'react';
import { InputScreen } from './screens/InputScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';

type Screen = 'input' | 'analytics';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('input');

  return (
    <div className="h-full">
      {currentScreen === 'input' ? (
        <InputScreen onAnalyticsClick={() => setCurrentScreen('analytics')} />
      ) : (
        <AnalyticsScreen onBackClick={() => setCurrentScreen('input')} />
      )}
    </div>
  );
}

export default App;
