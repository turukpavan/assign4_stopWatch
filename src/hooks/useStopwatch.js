import { useState, useEffect, useRef } from 'react';

export default function useStopwatch() {
  const [isRunning, setIsRunning] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0); 
  const [laps, setLaps] = useState([]);

  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      // Access the absolute latest state without introducing linter dependency warnings
      setTimeElapsed(currentValue => {
        startTimeRef.current = Date.now() - currentValue;
        return currentValue;
      });

      // Update smoothly every 30ms (~33 frames per second)
      intervalRef.current = setInterval(() => {
        setTimeElapsed(Date.now() - startTimeRef.current);
      }, 30);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setTimeElapsed(0);
    setLaps([]);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleFlag = () => {
    setLaps(prevLaps => {
      const nextLapNumber = prevLaps.length + 1;
      
      const previousTotalMs = prevLaps.length > 0 ? prevLaps[prevLaps.length - 1].rawTotalMs : 0;
      const lapDurationMs = timeElapsed - previousTotalMs;

      const formattedTotalTime = formatMsToTime(timeElapsed);
      const formattedLapTime = formatMsToTime(lapDurationMs);

      return [
        ...prevLaps,
        {
          id: String(nextLapNumber),
          lapNumber: nextLapNumber,
          lapTime: formattedLapTime,
          totalTime: formattedTotalTime,
          rawTotalMs: timeElapsed, 
        },
      ];
    });
  };

  function formatMsToTime(totalMs) {
    const hrs = Math.floor(totalMs / 3600000);
    const mns = Math.floor((totalMs % 3600000) / 60000);
    const scs = Math.floor((totalMs % 60000) / 1000);

    const pad = num => String(num).padStart(2, '0');
    return `${pad(hrs)}:${pad(mns)}:${pad(scs)}`;
  }

  // Derived state math formulas for presentation rendering
  const hour = Math.floor(timeElapsed / 3600000) % 24;
  const min = Math.floor(timeElapsed / 60000) % 60;
  const sec = Math.floor(timeElapsed / 1000) % 60;

  return {
    isRunning,
    setIsRunning,
    laps,
    setLaps,
    hour,
    min,
    sec,
    handleReset,
    handleFlag,
  };
}