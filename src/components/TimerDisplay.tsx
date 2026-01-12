import React from 'react';
import { TimerState } from '../types';
import { formatTime } from '../utils/format';
import './TimerDisplay.css';

interface TimerDisplayProps {
  elapsedTime: number;
  timerState: TimerState;
}

const TWENTY_MINUTES = 20 * 60;

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ elapsedTime, timerState }) => {
  if (timerState === TimerState.IDLE) {
    return (
      <div className="timer-display">
        <h1 className="timer-title">Just 20</h1>
      </div>
    );
  }

  if (timerState === TimerState.INITIAL_20MIN) {
    const remaining = Math.max(0, TWENTY_MINUTES - elapsedTime);
    return (
      <div className="timer-display">
        <div className="timer-value">{formatTime(remaining)}</div>
        <div className="timer-label">remaining</div>
      </div>
    );
  }

  // CONTINUED state
  return (
    <div className="timer-display">
      <div className="timer-value">{formatTime(elapsedTime)}</div>
      <div className="timer-label">keep going!</div>
    </div>
  );
};
