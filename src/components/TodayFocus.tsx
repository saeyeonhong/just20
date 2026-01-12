import React from 'react';
import { formatDuration } from '../utils/format';
import './TodayFocus.css';

interface TodayFocusProps {
  duration: number;
}

export const TodayFocus: React.FC<TodayFocusProps> = ({ duration }) => {
  return (
    <div className="today-focus">
      <div className="today-label">Today</div>
      <div className="today-value">{formatDuration(duration)}</div>
    </div>
  );
};
