export interface FocusSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  continuedAfter20Min: boolean;
  totalDuration: number; // in seconds
}

export enum TimerState {
  IDLE = 'idle',
  INITIAL_20MIN = 'initial20min',
  CONTINUED = 'continued',
}

export interface DayData {
  date: Date;
  duration: number;
}

export interface WeekData {
  week: number;
  duration: number;
}
