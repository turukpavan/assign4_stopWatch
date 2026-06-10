import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

export default function AlarmScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AlarmScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                      // Forces the view to fill the entire screen
    backgroundColor: '#000',      // Sets background to pure black
    justifyContent: 'center',     // Centers content vertically
    alignItems: 'center',         // Centers content horizontally
  },
  text: {
    color: '#FFF',                // Sets the text color to pure white
    fontSize: 18,                 // Optional: makes the text a bit more legible
  },
});