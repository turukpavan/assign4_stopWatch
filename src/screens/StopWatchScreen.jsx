import { View, StyleSheet } from 'react-native';
import React from 'react';
import Clock from '../components/Clock';
import Lap from '../components/Lap';
import Controller from '../components/Controllers';
import useStopwatch from '../hooks/useStopwatch'; // Import the business logic

export default function StopWatchScreen() {
  const {
    isRunning,
    setIsRunning,
    laps,
    setLaps,
    hour,
    min,
    sec,
    handleReset,
    handleFlag,
  } = useStopwatch();

  return (
    <View style={styles.container}>
      <View style={styles.child}>
        <Clock hour={hour} min={min} sec={sec} />
      </View>

      <View style={styles.child}>
        <Lap laps={laps} />
      </View>

      <View style={styles.BottomChild}>
        <Controller
          isRunning={isRunning}
          setIsRunning={setIsRunning}
          onReset={handleReset}
          handleFlag={handleFlag}
          setLaps={setLaps}
          type='Stopwatch'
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
  child: { 
    flex: 45, 
    width: '100%' 
  },
  BottomChild: { 
    flex: 10, 
    width: '100%',
    paddingBottom: 20 
  },
});