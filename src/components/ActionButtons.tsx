import React from 'react';
import { TimerState } from '../types';
import './ActionButtons.css';

interface ActionButtonsProps {
  timerState: TimerState;
  elapsedTime: number;
  onStart: () => void;
  onContinue: () => void;
  onStop: () => void;
  onCancel: () => void;
}

const TWENTY_MINUTES = 20 * 60;

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  timerState,
  elapsedTime,
  onStart,
  onContinue,
  onStop,
  onCancel,
}) => {
  if (timerState === TimerState.IDLE) {
    return (
      <div className="action-buttons">
        <button className="btn-start" onClick={onStart}>
          Start
        </button>
      </div>
    );
  }

  if (timerState === TimerState.INITIAL_20MIN) {
    if (elapsedTime >= TWENTY_MINUTES) {
      return (
        <div className="action-buttons action-buttons-column">
          <button className="btn-primary" onClick={onContinue}>
            Continue
          </button>
          <button className="btn-secondary" onClick={onStop}>
            Stop
          </button>
        </div>
      );
    }

    return (
      <div className="action-buttons">
        <button className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    );
  }

  // CONTINUED state
  return (
    <div className="action-buttons">
      <button className="btn-primary" onClick={onStop}>
        Stop
      </button>
    </div>
  );
};
