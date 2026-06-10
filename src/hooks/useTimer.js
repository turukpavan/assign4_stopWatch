import { useState, useEffect, useRef } from 'react';

export default function useTimer() {
  const [startTimer, setStartTimer] = useState(false);
  const [showClock, setShowClock] = useState(false);
  const [freqTmrData, setFreqTmrData] = useState([]);

  // Picker States
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(21);
  const [seconds, setSeconds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  // Production Refs
  const intervalRef = useRef(null);
  const endTimeRef = useRef(0);
  const totalDurationRef = useRef(0);

  // Synchronize picker values into ref
  useEffect(() => {
    totalDurationRef.current = hours * 3600 + minutes * 60 + seconds;
  }, [hours, minutes, seconds]);

  // Main Production Timer Cycle Hook
  useEffect(() => {
    if (startTimer) {
      if (!showClock) {
        const totalSecs = totalDurationRef.current;

        if (totalSecs > 0) {
          setTimeLeft(totalSecs);
          setShowClock(true);
          endTimeRef.current = Date.now() + totalSecs * 1000;
        } else {
          setStartTimer(false);
          return;
        }
      } else {
        endTimeRef.current = Date.now() + timeLeft * 1000;
      }

      intervalRef.current = setInterval(() => {
        const remainingMs = endTimeRef.current - Date.now();
        const remainingSecs = Math.ceil(remainingMs / 1000);

        if (remainingSecs <= 0) {
          clearInterval(intervalRef.current);
          setStartTimer(false);
          setShowClock(false);
          setTimeLeft(0);
        } else {
          setTimeLeft(remainingSecs);
        }
      }, 200);

    } else {
      setShowClock(false); 
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startTimer, showClock, timeLeft]);

  // Logic Handlers
  const handleAddTmr = () => {
    setFreqTmrData((prev) => [
      ...prev,
      {
        id: prev.length ? String(prev.length + 1) : "1",
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0')
      }
    ]);
  };

  const handleSetTimerOnListCLick = (hoursStr, minStr, secStr) => {
    setStartTimer(false);
    setShowClock(false);
    if (intervalRef.current) clearInterval(intervalRef.current);

    const hoursInNumber = Number(hoursStr) || 0;
    const minsInNumber = Number(minStr) || 0;
    const secsInNumber = Number(secStr) || 0;

    setHours(hoursInNumber);
    setMinutes(minsInNumber);
    setSeconds(secsInNumber);

    const totalSecs = hoursInNumber * 3600 + minsInNumber * 60 + secsInNumber;
    setTimeLeft(totalSecs);
  };

  const handleReset = () => {
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    setTimeLeft(0);
    setStartTimer(false);
    setShowClock(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  // Math conversions for presentation view formatting
  const displayHours = Math.floor(timeLeft / 3600);
  const displayMinutes = Math.floor((timeLeft % 3600) / 60);
  const displaySeconds = timeLeft % 60;

  // Return everything the UI needs to display text or register button interactions
  return {
    startTimer,
    setStartTimer,
    showClock,
    freqTmrData,
    hours,
    setHours,
    minutes,
    setMinutes,
    seconds,
    setSeconds,
    displayHours,
    displayMinutes,
    displaySeconds,
    handleAddTmr,
    handleSetTimerOnListCLick,
    handleReset,
  };
}