import { GardenBackground } from './components/GardenBackground';
import { GameBoard } from './components/GameBoard';
import { HomeScreen } from './components/HomeScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { useMoleGame } from './hooks/useMoleGame';

export default function App() {
  const {
    screen,
    holes,
    score,
    bestScore,
    isNewRecord,
    timeLeft,
    hits,
    goldenHits,
    misses,
    accuracy,
    soundEnabled,
    startGame,
    pauseGame,
    resumeGame,
    goHome,
    toggleSound,
    whackHole,
  } = useMoleGame();

  return (
    <div className="app-root">
      <GardenBackground />

      {screen === 'home' && (
        <HomeScreen
          bestScore={bestScore}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onPlay={startGame}
        />
      )}

      {(screen === 'playing' || screen === 'paused') && (
        <GameBoard
          holes={holes}
          score={score}
          bestScore={bestScore}
          timeLeft={timeLeft}
          hits={hits}
          soundEnabled={soundEnabled}
          isPaused={screen === 'paused'}
          onWhack={whackHole}
          onPause={pauseGame}
          onResume={resumeGame}
          onRestart={startGame}
          onHome={goHome}
          onToggleSound={toggleSound}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          score={score}
          bestScore={bestScore}
          isNewRecord={isNewRecord}
          hits={hits}
          goldenHits={goldenHits}
          misses={misses}
          accuracy={accuracy}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onPlayAgain={startGame}
          onHome={goHome}
        />
      )}
    </div>
  );
}
