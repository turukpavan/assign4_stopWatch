import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AlarmClock, Globe, Timer } from 'lucide-react-native';
// Rename the import slightly to avoid variable naming conflicts with your route/screens
import FontAwesomeIcon from 'react-native-vector-icons/Fontisto';
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AlarmScreen from '../screens/AlarmScreen';
import WorldClockScreen from '../screens/WorldClock';
import StopWatchScreen from '../screens/StopWatchScreen';
import TimerScreen from '../screens/TimerScreen';

const Tab = createBottomTabNavigator();

// Map route names directly to their icon-rendering functions or components
const tabIcons = {
  Alarm: ({ color, size }) => <AlarmClock color={color} size={size} />,
  WorldClock: ({ color, size }) => <Globe color={color} size={size} />,
  Timer: ({ color, size }) => (
    <MaterialDesignIcons name="timer-sand-complete" color={color} size={size} />
  ),
  // 👇 Custom FontAwesome5 icon loader
  Stopwatch: ({ color, size }) => (
    <FontAwesomeIcon name="stopwatch" color={color} size={size} solid />
  ),
};

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: {
          backgroundColor: 'black',
        },
        tabBarActiveTintColor: '#FFFF',
        tabBarInactiveTintColor: '#8E8E93',

        tabBarIcon: ({ color, size }) => {
          const renderIcon = tabIcons[route.name];
          // Execute the matching function and pass down the color and size configuration
          return renderIcon ? renderIcon({ color, size }) : null;
        },

        headerShown: false,
      })}
    >
      <Tab.Screen name="Alarm" component={AlarmScreen} />
      <Tab.Screen name="WorldClock" component={WorldClockScreen} />
      <Tab.Screen name="Stopwatch" component={StopWatchScreen} />
      <Tab.Screen name="Timer" component={TimerScreen} />
    </Tab.Navigator>
  );
}
