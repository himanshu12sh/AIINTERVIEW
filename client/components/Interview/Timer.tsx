import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

interface TimerProps {
  timeLeft: number;
  totalTime: number; // Made required since it's always passed
}

const Timer = ({ timeLeft, totalTime }: TimerProps) => {
  // Prevent division by zero
  const percentage = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0;

  const getColor = () => {
    if (percentage > 60) return '#10b981';
    if (percentage > 30) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div style={{ width: 80, height: 80 }}>
      <CircularProgressbar
        value={percentage}
        text={String(timeLeft)}
        styles={buildStyles({
          textSize: '24px',
          textColor: '#1f2937',
          pathColor: getColor(),
          trailColor: '#e5e7eb',
          pathTransition: 'stroke-dashoffset 0.5s ease',
        })}
      />
    </div>
  );
};

export default Timer;