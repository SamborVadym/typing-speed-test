import { AppearanceBar } from './components/AppearanceBar';
import { CertificatePanel } from './components/CertificatePanel';
import { Controls } from './components/Controls';
import { HistoryList } from './components/HistoryList';
import { MistakesBreakdown } from './components/MistakesBreakdown';
import { Results } from './components/Results';
import { SettingsBar } from './components/SettingsBar';
import { TypingArea } from './components/TypingArea';
import { useAppearance } from './hooks/useAppearance';
import { useCertificate } from './hooks/useCertificate';
import { useKeyboardFocus } from './hooks/useKeyboardFocus';
import { TOUCH_QUERY, useMediaQuery } from './hooks/useMediaQuery';
import { useTypingTest } from './hooks/useTypingTest';

export const App = () => {
  const test = useTypingTest();
  const certificate = useCertificate(test.lastResult);
  const isTouch = useMediaQuery(TOUCH_QUERY);
  const { areaRef, onFocus } = useKeyboardFocus(isTouch);
  const { appearance, textStyle, toggleTheme, selectTextSize } = useAppearance();

  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col gap-8 px-4 py-10 text-slate-200">
      <header className="flex flex-col items-center gap-4">
        <h1 className="text-3xl font-bold text-amber-400">Typing Speed Test</h1>
        <SettingsBar
          settings={test.settings}
          onSelectDuration={test.selectDuration}
          onSelectVariant={test.selectVariant}
          onToggleStopOnError={test.toggleStopOnError}
        />
        <AppearanceBar
          appearance={appearance}
          onToggleTheme={toggleTheme}
          onSelectTextSize={selectTextSize}
        />
      </header>
      {test.status === 'finished' ? (
        <>
          <Results
            stats={test.stats}
            isNewBest={test.isNewBest}
            showRawWpm={!test.settings.stopOnError}
            chart={test.chart}
          />
          <MistakesBreakdown
            missedWords={test.missedWords}
            missedKeys={test.missedKeys}
            keyHeat={test.keyHeat}
            onPractice={test.practiceMissedWords}
          />
          {test.lastResult !== null && <CertificatePanel {...certificate} />}
        </>
      ) : (
        <TypingArea
          {...test}
          textStyle={textStyle}
          isTouch={isTouch}
          areaRef={areaRef}
          onFocus={onFocus}
        />
      )}
      <Controls isTouch={isTouch} onRestart={test.restart} onNewText={test.newText} />
      <HistoryList history={test.history} best={test.best} />
    </main>
  );
};
