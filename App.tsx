import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomTabs from './src/Tabs/BottomTabs';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

function App() {
  return (
    // SafeAreaProvider is required at the root of the app
    <SafeAreaProvider>
      {/* Use a standard View (or no wrapper at all) around NavigationContainer.
        React Navigation will handle the safe areas internally for tabs and headers!
      */}
      <View style={styles.container}>
        <NavigationContainer>
          <BottomTabs />
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;