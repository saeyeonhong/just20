import { useState, useEffect, useCallback, useRef } from 'react';
import { FocusSession, TimerState } from '../types';
import { 
  startOfDay, 
  isToday, 
  subDays, 
  isSameDay,
  startOfWeek,
  isSameWeek
} from 'date-fns';

const TWENTY_MINUTES = 20 * 60; // 1200 seconds
const STORAGE_KEY = 'just20_sessions';

export const useFocusSession = () => {
  const [sessions, setSessions] = useState<FocusSession[]>([]);
  const [currentSession, setCurrentSession] = useState<FocusSession | null>(null);
  const [timerState, setTimerState] = useState<TimerState>(TimerState.IDLE);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef<number | null>(null);

  // Load sessions from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const sessionsWithDates = parsed.map((s: any) => ({
          ...s,
          startTime: new Date(s.startTime),
          endTime: s.endTime ? new Date(s.endTime) : undefined,
        }));
        setSessions(sessionsWithDates);
      } catch (error) {
        console.error('Failed to load sessions:', error);
      }
    }
  }, []);

  // Save sessions to localStorage whenever they change
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    }
  }, [sessions]);

  // Timer effect
  useEffect(() => {
    if (timerState === TimerState.INITIAL_20MIN || timerState === TimerState.CONTINUED) {
      intervalRef.current = window.setInterval(() => {
        setElapsedTime((prev) => {
          const newTime = prev + 1;
          
          // Stop at 20 minutes for initial timer
          if (timerState === TimerState.INITIAL_20MIN && newTime >= TWENTY_MINUTES) {
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
          }
          
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerState]);

  const startInitial20Min = useCallback(() => {
    const newSession: FocusSession = {
      id: Date.now().toString(),
      startTime: new Date(),
      continuedAfter20Min: false,
      totalDuration: 0,
    };
    setCurrentSession(newSession);
    setTimerState(TimerState.INITIAL_20MIN);
    setElapsedTime(0);
  }, []);

  const continueSession = useCallback(() => {
    if (currentSession) {
      setCurrentSession({
        ...currentSession,
        continuedAfter20Min: true,
      });
      setTimerState(TimerState.CONTINUED);
      setElapsedTime(TWENTY_MINUTES);
    }
  }, [currentSession]);

  const stopSession = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (currentSession) {
      const completedSession: FocusSession = {
        ...currentSession,
        endTime: new Date(),
        totalDuration: elapsedTime,
      };
      setSessions((prev) => [...prev, completedSession]);
    }

    setCurrentSession(null);
    setTimerState(TimerState.IDLE);
    setElapsedTime(0);
  }, [currentSession, elapsedTime]);

  const cancelSession = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setCurrentSession(null);
    setTimerState(TimerState.IDLE);
    setElapsedTime(0);
  }, []);

  // Statistics functions
  const todayFocusTime = useCallback(() => {
    return sessions
      .filter((s) => isToday(s.startTime))
      .reduce((acc, s) => acc + s.totalDuration, 0);
  }, [sessions]);

  const weeklyFocusTime = useCallback(() => {
    const result = [];
    for (let i = 0; i < 7; i++) {
      const date = subDays(new Date(), i);
      const dayStart = startOfDay(date);
      
      const duration = sessions
        .filter((s) => isSameDay(s.startTime, dayStart))
        .reduce((acc, s) => acc + s.totalDuration, 0);
      
      result.unshift({ date: dayStart, duration });
    }
    return result;
  }, [sessions]);

  const monthlyFocusTime = useCallback(() => {
    const result = [];
    const today = new Date();
    
    for (let i = 0; i < 4; i++) {
      const weekStart = startOfWeek(subDays(today, i * 7));
      
      const duration = sessions
        .filter((s) => isSameWeek(s.startTime, weekStart))
        .reduce((acc, s) => acc + s.totalDuration, 0);
      
      result.unshift({ week: 4 - i, duration });
    }
    return result;
  }, [sessions]);

  return {
    sessions,
    currentSession,
    timerState,
    elapsedTime,
    startInitial20Min,
    continueSession,
    stopSession,
    cancelSession,
    todayFocusTime,
    weeklyFocusTime,
    monthlyFocusTime,
  };
};
