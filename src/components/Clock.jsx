import { View, Text, StyleSheet, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';

const { height, width } = Dimensions.get('screen');
const CLOCK_SIZE = width - 100;

// Radius for your first (outer) ring of 60 dots
const OUTER_DOT_RADIUS = CLOCK_SIZE / 2 - 15;

// Radius for your second (inner) ring of dots - smaller radius acts like "padding"
const INNER_DOT_RADIUS = OUTER_DOT_RADIUS - 15;

export default function Clock({ hour, min, sec }) {
  const dots = Array.from({ length: 60 });

  // This variable stores the index (0-59) of the single dot you want to show
  // Change this number (or pass it as a prop/state) to move the active dot
  const activeStep = sec;

  return (
    <View style={styles.container}>
      <View style={[styles.roundContainer]}>
        <View style={styles.dotBorder}>
          {/* FIRST VIEW: Loop for the 60 Outer Dots */}
          {dots.map((_, index) => {
            const angle = (index * 6 * Math.PI) / 180 - Math.PI / 2;
            const x = OUTER_DOT_RADIUS * Math.cos(angle);
            const y = OUTER_DOT_RADIUS * Math.sin(angle);

            return (
              <View
                key={`outer-${index}`}
                style={[
                  styles.customDot,
                  index === activeStep && styles.activeDotHighlight,
                  {
                    transform: [{ translateX: x }, { translateY: y }],
                  },
                ]}
              />
            );
          })}

          {/* SECOND VIEW: Loop for the Inner Dots (Only shows the activeStep dot) */}
          {dots.map((_, index) => {
            // Only render the dot if its index matches your active variable
            if (index !== activeStep) return null;

            const angle = (index * 6 * Math.PI) / 180 - Math.PI / 2;
            const x = INNER_DOT_RADIUS * Math.cos(angle);
            const y = INNER_DOT_RADIUS * Math.sin(angle);

            return (
              <View
                key={`inner-${index}`}
                style={[
                  styles.customDot,
                  styles.activeDotHighlight, // Special styling for the active dot
                  {
                    transform: [{ translateX: x }, { translateY: y }],
                  },
                ]}
              />
            );
          })}

          <View style={styles.timeContainer}>
            <Text style={styles.hours}>{String(hour).padStart(2, '0')}:</Text>
            <Text style={styles.min}>{String(min).padStart(2, '0')}.</Text>
            <Text style={styles.sec}>{String(sec).padStart(2, '0')}</Text>
          </View>
          <View style={styles.timeContainer}>
            <Text style={styles.text}>00:</Text>
            <Text style={styles.text}>00.</Text>
            <Text style={styles.text}>00</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop : 15,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  dotBorder: {
    borderColor: '#fff',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  customDot: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 3 / 2,
    backgroundColor: '#ffffff92',

    // Adjusted for a visible glow effect on a tiny 3px element
  },
  // Optional extra styling to make your single active dot stand out (e.g., Red or Larger)
  activeDotHighlight: {
    backgroundColor: 'red',
    width: 5,
    height: 5,
    borderRadius: 5 / 2,
  },
  roundContainer: {
    width: width - 100,
    height: width - 100,
    borderRadius: width - 100,
    borderWidth: 3,
    borderColor: '#d87e7e43',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    boxShadow: '20px 15px 80px rgba(189, 24, 24, 0.56)',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
  },
  hours: {
    fontSize: 35,
    fontWeight: 500,
    color: '#fff',
  },
  min: {
    fontSize: 35,
    fontWeight: 500,
    color: 'red',
  },
  sec: {
    fontSize: 35,
    color: 'red',
    fontWeight: 500,
  },
});
