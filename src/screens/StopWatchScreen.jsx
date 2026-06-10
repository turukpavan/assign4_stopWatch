import { View, StyleSheet } from 'react-native';
import React, { useState, useEffect } from 'react';
import Clock from '../components/Clock';
import Lap from '../components/Lap';
import Controller from '../components/Controllers';

export default function StopWatchScreen() {
  const [hour, setHour] = useState(0);
  const [min, setMin] = useState(0);
  const [sec, setSec] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  // Reset function to clear all time values and stop the timer
  const handleReset = () => {
    setIsRunning(false);
    setHour(0);
    setMin(0);
    setSec(0);
  };
  //   start/stop button
  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSec(prevSec => {
          if (prevSec === 59) {
            setMin(prevMin => {
              if (prevMin === 59) {
                setHour(prevHour => (prevHour + 1) % 24);
                return 0;
              }
              return prevMin + 1;
            });
            return 0;
          }
          return prevSec + 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  //   flag
  const handleFlag = () => {
    setLaps(prevLaps => {
      const nextLapNumber = prevLaps.length + 1;

      // 1. Calculate current total time in raw seconds
      const currentTotalSeconds = hour * 3600 + min * 60 + sec;

      // 2. Get the total seconds from when the PREVIOUS lap was clicked
      // If it's the first lap, the previous total time was 0 seconds
      const previousTotalSeconds =
        prevLaps.length > 0 ? prevLaps[prevLaps.length - 1].rawTotalSeconds : 0;

      // 3. SUBTRACTION: Current Total Time - Previous Total Time
      const lapDurationSeconds = currentTotalSeconds - previousTotalSeconds;

      // 4. Format both variables into display strings for your UI columns
      const formattedTotalTime = `${String(hour).padStart(2, '0')}:${String(
        min,
      ).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
      const formattedLapTime = formatSecondsToTime(lapDurationSeconds);

      return [
        ...prevLaps,
        {
          id: String(nextLapNumber),
          lapNumber: nextLapNumber,
          lapTime: formattedLapTime, // Displayed in Lap Time column
          totalTime: formattedTotalTime, // Displayed in Total column
          rawTotalSeconds: currentTotalSeconds, // Stored to subtract against next time!
        },
      ];
    });
  };

  // Simple helper function to turn the subtracted seconds back into an HH:MM:SS string
  function formatSecondsToTime(totalSecs) {
    const hrs = Math.floor(totalSecs / 3600);
    const mns = Math.floor((totalSecs % 3600) / 60);
    const scs = totalSecs % 60;

    const pad = num => String(num).padStart(2, '0');
    return `${pad(hrs)}:${pad(mns)}:${pad(scs)}`;
  }
  return (
    <View style={styles.container}>
      <View style={styles.child}>
        {/* Pass the time values down as props */}
        <Clock hour={hour} min={min} sec={sec} />
      </View>

      <View style={styles.child}>
        <Lap laps={laps} />
      </View>

      <View style={styles.BottomChild}>
        {/* Pass control state down to manage button toggle */}
        <Controller
          isRunning={isRunning}
          setIsRunning={setIsRunning}
          onReset={handleReset}
          handleFlag={handleFlag}
          setLaps={setLaps}
          type = 'Stopwatch'
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  child: { flex: 45, width: '100%' },
  BottomChild: { flex: 10, width: '100%' },
});
