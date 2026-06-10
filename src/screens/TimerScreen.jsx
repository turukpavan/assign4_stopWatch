import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Clock from '../components/Clock';
import WheelPicker from '@quidone/react-native-wheel-picker';
import Controllers from '../components/Controllers';
import useTimer from '../hooks/useTimer'; // Import your custom hook

export default function TimerScreen() {
  // Extract all business states and handlers directly from your hook
  const {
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
  } = useTimer();

  const createDataArr = max => {
    return [...Array(max).keys()].map(index => ({
      value: index,
      label: index.toString().padStart(2, '0'),
    }));
  };

  return (
    <View style={styles.container}>
      {showClock ? (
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
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.flatlistContainer}
                  onPress={() => handleSetTimerOnListCLick(item.hours, item.minutes, item.seconds)}
                >
                  <Text style={{ color: 'white' }}>{item.id}</Text>
                  <Text style={{ color: 'white' }}>{`${item.hours}:${item.minutes}.${item.seconds}`}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      )}

      {/* Shared Controllers Layout */}
      <View style={styles.controllersContainer}>
        <Controllers
          setIsRunning={setStartTimer}
          isRunning={startTimer}
          onReset={handleReset}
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
  clockActiveContainer: {
    flex: 1,                  
    justifyContent: 'center', 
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
    paddingBottom: 40, 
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