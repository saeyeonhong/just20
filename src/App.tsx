import React, { useState } from 'react';
import { useFocusSession } from './hooks/useFocusSession';
import { TimerDisplay } from './components/TimerDisplay';
import { ActionButtons } from './components/ActionButtons';
import { TodayFocus } from './components/TodayFocus';
import { StatsView } from './components/StatsView';
import { isToday } from 'date-fns';
import './App.css';

function App() {
  const {
    sessions,
    timerState,
    elapsedTime,
    startInitial20Min,
    continueSession,
    stopSession,
    cancelSession,
    todayFocusTime,
    weeklyFocusTime,
    monthlyFocusTime,
  } = useFocusSession();

  const [showStats, setShowStats] = useState(false);

  const todaySessionCount = sessions.filter((s) => isToday(s.startTime)).length;

  return (
    <div className="app">
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <button className="stats-button" onClick={() => setShowStats(true)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="13" width="4" height="8" rx="1" fill="currentColor" />
              <rect x="10" y="9" width="4" height="12" rx="1" fill="currentColor" />
              <rect x="17" y="5" width="4" height="16" rx="1" fill="currentColor" />
            </svg>
          </button>
        </header>

        {/* Main Content */}
        <main className="app-main">
          <div className="timer-section">
            <TimerDisplay elapsedTime={elapsedTime} timerState={timerState} />
          </div>

          <div className="actions-section">
            <ActionButtons
              timerState={timerState}
              elapsedTime={elapsedTime}
              onStart={startInitial20Min}
              onContinue={continueSession}
              onStop={stopSession}
              onCancel={cancelSession}
            />
          </div>

          <div className="today-section">
            <TodayFocus duration={todayFocusTime()} />
          </div>
        </main>
      </div>

      {/* Stats Modal */}
      {showStats && (
        <StatsView
          todayDuration={todayFocusTime()}
          weeklyData={weeklyFocusTime()}
          monthlyData={monthlyFocusTime()}
          sessionCount={todaySessionCount}
          onClose={() => setShowStats(false)}
        />
      )}
    </div>
  );
}

export default App;
