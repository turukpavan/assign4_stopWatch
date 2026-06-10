import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function Lap({ laps }) {
  const descendingLaps = [...laps].sort((a, b) => b.lapNumber - a.lapNumber);

  const renderLapItem = ({ item }) => (
    <View style={styles.lapRow}>
      <Text style={[styles.text, styles.columnLap]}>
        {String(item.lapNumber).padStart(2, '0')}
      </Text>
      <Text style={[styles.text, styles.columnTime, styles.monoFont]}>
        + {item.lapTime}
      </Text>
      <Text style={[styles.text, styles.columnTotal, styles.monoFont]}>
        {item.totalTime}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.headerText, styles.columnLap]}>Lap</Text>
        <Text style={[styles.headerText, styles.columnTime]}>Lap Time</Text>
        <Text style={[styles.headerText, styles.columnTotal]}>Total</Text>
      </View>

      <FlatList
        data={descendingLaps}
        renderItem={renderLapItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20, // Increased padding slightly for cleaner edge spacing
    marginTop: 15,
  },
  headerRow: {
    flexDirection: 'row',
    width: '100%', // Explicitly expand header to full width
    borderBottomWidth: 1,
    borderBottomColor: '#444',
    paddingBottom: 8,
    marginBottom: 4,
  },
  headerText: {
    color: '#8e8e93',
    fontSize: 14,
    fontWeight: '600',
  },
  lapRow: {
    flexDirection: 'row',
    width: '100%', // Explicitly expand layout rows to full width
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2c2c2e',
  },
  text: {
    color: '#ffffff91',
    fontSize: 16,
  },
  monoFont: {
    fontVariant: ['tabular-nums'],
  },
  /* FIXED: Adjusted alignments to anchor your data elements properly */
  columnLap: {
    flex: 1,
    textAlign: 'left', // Keep lap counter aligned to the left edge
  },
  columnTime: {
    flex: 1,
    textAlign: 'center', // Center your individual lap times in the middle
  },
  columnTotal: {
    flex: 1,
    textAlign: 'right', // Align total running times cleanly to the right edge
  },
  listContent: {
    paddingBottom: 30,
  },
});
