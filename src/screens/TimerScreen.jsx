import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Clock from '../components/Clock';
import WheelPicker from '@quidone/react-native-wheel-picker';
import Controllers from '../components/Controllers';

export default function TimerScreen() {
  const [startTimer, setStartTimer] = useState(false);
  const [showClock, setShowClock] = useState(false);
  const [freqTmrData, setFreqTmrData] = useState([]);

  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(21);
  const [seconds, setSeconds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  const createDataArr = max => {
    return [...Array(max).keys()].map(index => ({
      value: index,
      label: index.toString().padStart(2, '0'),
    }));
  };

  useEffect(() => {
    let intervalId = null;

    if (startTimer) {
      if (!showClock) {
        const totalSecs = hours * 3600 + minutes * 60 + seconds;

        if (totalSecs > 0) {
          setTimeLeft(totalSecs);
          setShowClock(true);
        } else {
          setStartTimer(false);
          return;
        }
      }

      intervalId = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            clearInterval(intervalId);
            setStartTimer(false);
            setShowClock(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      setShowClock(false);
      if (intervalId) clearInterval(intervalId);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [startTimer, showClock, hours, minutes, seconds]);

  const displayHours = Math.floor(timeLeft / 3600);
  const displayMinutes = Math.floor((timeLeft % 3600) / 60);
  const displaySeconds = timeLeft % 60;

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
    const hoursInNumber = Number(hoursStr) || 0;
    const minsInNumber = Number(minStr) || 0;
    const secsInNumber = Number(secStr) || 0;

    setHours(hoursInNumber);
    setMinutes(minsInNumber);
    setSeconds(secsInNumber);

    const totalSecs = hoursInNumber * 3600 + minsInNumber * 60 + secsInNumber;
    setTimeLeft(totalSecs);
  };

  return (
    <View style={styles.container}>
      {showClock ? (
        // FIXED: The clock container expands to push the controllers down
        <View style={styles.clockActiveContainer}>
          <Clock
            hour={displayHours}
            min={displayMinutes}
            sec={displaySeconds}
          />
        </View>
      ) : (
        <View style={styles.setupContainer}>
          <View style={styles.pickerContainer}>
            <WheelPicker
              style={styles.picker}
              itemTextStyle={styles.pickerItem}
              value={hours}
              data={createDataArr(24)}
              onValueChanged={({ item }) => setHours(item.value)}
            />
            <Text style={styles.colon}>:</Text>
            <WheelPicker
              style={styles.picker}
              itemTextStyle={styles.pickerItem}
              value={minutes}
              data={createDataArr(60)}
              onValueChanged={({ item }) => setMinutes(item.value)}
            />
            <Text style={styles.colon}>:</Text>
            <WheelPicker
              style={styles.picker}
              itemTextStyle={styles.pickerItem}
              value={seconds}
              data={createDataArr(60)}
              onValueChanged={({ item }) => setSeconds(item.value)}
            />
          </View>
        </View>
      )}

      {/* Frequently Used Timers Layer */}
      {!showClock && (
        <View style={styles.timerListContainer}>
          <View style={styles.listHeader}>
            <Text style={styles.timerListText}>Frequently used timers</Text>
            <Text onPress={handleAddTmr} style={styles.addText}>Add</Text>
          </View>
          <View style={{ flex: 1 }}>
            <FlatList
              data={freqTmrData}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.flatlistContainer}
                  onPress={() => handleSetTimerOnListCLick(item.hours, item.minutes, item.seconds)}
                >
                  <Text style={{ color: 'white' }}>{item.id}</Text>
                  <Text style={{ color: 'white' }}>{`${item.hours}:${item.minutes}.${item.seconds}`}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={item => item.id}
            />
          </View>
        </View>
      )}

      {/* Shared Controllers Layout */}
      <View style={styles.controllersContainer}>
        <Controllers
          setIsRunning={setStartTimer}
          isRunning={startTimer}
          onReset={() => {
            setHours(0);
            setMinutes(0);
            setSeconds(0);
            setTimeLeft(0);
            setStartTimer(false);
          }}
          type='Timer'
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'space-between',
  },
  setupContainer: {
    flex: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // FIXED: New style for when the clock is active
  clockActiveContainer: {
    flex: 1,                  // Takes up all available top screen space
    justifyContent: 'flex-start', // Centers the clock digits vertically in that top space
    alignItems: 'center',
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    height: 200,
  },
  picker: {
    flex: 1,
    height: 150,
  },
  pickerItem: {
    color: '#FFF',
    fontSize: 40,
  },
  colon: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginHorizontal: 4,
    paddingBottom: 6,
  },
  timerListContainer: {
    flex: 45,
    paddingHorizontal: 20,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingBottom: 15,
  },
  timerListText: {
    color: '#8E8E93',
    fontSize: 14,
  },
  addText: {
    color: '#FF453A',
    fontSize: 14,
    fontWeight: '600',
  },
  controllersContainer: {
    paddingBottom: 40, // Elegant padding from the home indicator bar / screen bottom
    justifyContent: 'center',
  },
  flatlistContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#7b7b7b"
  }
});