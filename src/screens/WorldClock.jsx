import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

export default function WorldClock() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>WorldClock</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                  // Fills the entire screen area
    backgroundColor: '#000',  // Pure black background
    justifyContent: 'center', // Centers content vertically
    alignItems: 'center',     // Centers content horizontally
  },
  text: {
    color: '#FFF',            // Pure white text
    fontSize: 18,
  },
});