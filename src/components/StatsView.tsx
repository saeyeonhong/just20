import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { DayData, WeekData } from '../types';
import { formatDuration, getDayLabel } from '../utils/format';
import './StatsView.css';

interface StatsViewProps {
  todayDuration: number;
  weeklyData: DayData[];
  monthlyData: WeekData[];
  sessionCount: number;
  onClose: () => void;
}

type Period = 'week' | 'month';

export const StatsView: React.FC<StatsViewProps> = ({
  todayDuration,
  weeklyData,
  monthlyData,
  sessionCount,
  onClose,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('week');

  const weeklyChartData = weeklyData.map((item) => ({
    name: getDayLabel(item.date),
    minutes: Math.round(item.duration / 60),
  }));

  const monthlyChartData = monthlyData.map((item) => ({
    name: `Week ${item.week}`,
    hours: parseFloat((item.duration / 3600).toFixed(1)),
  }));

  const hasWeeklyData = weeklyData.some((d) => d.duration > 0);
  const hasMonthlyData = monthlyData.some((d) => d.duration > 0);

  return (
    <div className="stats-overlay" onClick={onClose}>
      <div className="stats-modal" onClick={(e) => e.stopPropagation()}>
        <div className="stats-header">
          <h2>Statistics</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="stats-content">
          {/* Today's Summary */}
          <div className="today-summary">
            <div className="summary-label">Today's Focus</div>
            <div className="summary-value">{formatDuration(todayDuration)}</div>
            {sessionCount > 0 && (
              <div className="summary-sessions">
                {sessionCount} session{sessionCount === 1 ? '' : 's'}
              </div>
            )}
          </div>

          {/* Period Selector */}
          <div className="period-selector">
            <button
              className={`period-btn ${selectedPeriod === 'week' ? 'active' : ''}`}
              onClick={() => setSelectedPeriod('week')}
            >
              Week
            </button>
            <button
              className={`period-btn ${selectedPeriod === 'month' ? 'active' : ''}`}
              onClick={() => setSelectedPeriod('month')}
            >
              Month
            </button>
          </div>

          {/* Charts */}
          <div className="chart-container">
            {selectedPeriod === 'week' ? (
              <>
                <h3 className="chart-title">Last 7 Days</h3>
                {hasWeeklyData ? (
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={weeklyChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis
                        dataKey="name"
                        stroke="rgba(255,255,255,0.6)"
                        style={{ fontSize: '0.75rem' }}
                      />
                      <YAxis
                        stroke="rgba(255,255,255,0.6)"
                        style={{ fontSize: '0.75rem' }}
                        tickFormatter={(value) => `${value}m`}
                      />
                      <Bar dataKey="minutes" fill="white" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="empty-chart">
                    <div className="empty-icon">📊</div>
                    <div className="empty-text">No focus sessions this week</div>
                  </div>
                )}
              </>
            ) : (
              <>
                <h3 className="chart-title">Last 4 Weeks</h3>
                {hasMonthlyData ? (
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={monthlyChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis
                        dataKey="name"
                        stroke="rgba(255,255,255,0.6)"
                        style={{ fontSize: '0.75rem' }}
                      />
                      <YAxis
                        stroke="rgba(255,255,255,0.6)"
                        style={{ fontSize: '0.75rem' }}
                        tickFormatter={(value) => `${value}h`}
                      />
                      <Bar dataKey="hours" fill="white" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="empty-chart">
                    <div className="empty-icon">📊</div>
                    <div className="empty-text">No focus sessions this month</div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
