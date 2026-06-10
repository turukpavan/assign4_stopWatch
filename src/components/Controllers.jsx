import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Reload from 'react-native-vector-icons/Ionicons';
import { MousePointer2 } from 'lucide-react-native';

export default function Controllers({
  isRunning,
  setIsRunning,
  onReset,
  handleFlag,
  type,
  setLaps = () => {}
}) {
  const isTimerMode = type === 'Timer';

  const handleResetButton = () => {
    onReset();
    setLaps([]);
  };

  return (
    <View style={[styles.container, isTimerMode && styles.timerModeContainer]}>
      
      {/* Reset Button: Hidden if it is a Timer */}
      {!isTimerMode && (
        <TouchableOpacity 
          onPress={handleResetButton} 
          disabled={isRunning}
          style={[isRunning && styles.disabledButton]}
        >
          <Reload
            name='reload'
            size={40}
            color='white'
          />
        </TouchableOpacity>
      )}

      {/* Main Play/Pause Control Button: Always visible and centered */}
      <TouchableOpacity
        style={styles.playControls}
        onPress={() => {
          setIsRunning(!isRunning);
        }}
      >
        <Icon
          name={isRunning ? 'pause' : 'play'}
          size={15}
          color="white"
        />
      </TouchableOpacity>

      {/* Flag / Action Button: Hidden if it is a Timer */}
      {!isTimerMode && (
        <TouchableOpacity onPress={handleFlag}>
          <Text style={styles.text}>
            <MousePointer2
              size={40}
              color="white"
            />
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
  },
  // FIXED: Simply switching to center completely drops the play button into the true middle
  timerModeContainer: {
    justifyContent: 'center', 
  },
  text: {
    color: '#fff',
  },
  disabledButton: {
    opacity: 0.3,
  },
  playControls: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
    backgroundColor: '#fe4040',
    padding: 10,
    borderColor: 'red',
    borderRadius: 100,
  }
});