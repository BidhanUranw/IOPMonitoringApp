import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

interface IOPHistory {
  iopValue: number;
  timestamp: string;
  deviceId: string;
}

interface Props {
  data: IOPHistory[];
}

const IOPHistoryChart: React.FC<Props> = ({ data }) => {
  if (data.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>IOP History</Text>
        <Text style={styles.noData}>No readings available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent IOP Readings</Text>
      <ScrollView style={styles.scrollView}>
        {data.slice(0, 10).map((reading, index) => (
          <View key={index} style={styles.readingItem}>
            <View style={styles.readingHeader}>
              <Text style={styles.readingValue}>
                {reading.iopValue} mmHg
              </Text>
              <Text style={styles.readingTime}>
                {new Date(reading.timestamp).toLocaleDateString()}
              </Text>
            </View>
            <View style={[
              styles.iopBar,
              { width: `${Math.min(reading.iopValue * 3, 100)}%` },
              reading.iopValue > 21 ? styles.highIOP : styles.normalIOP
            ]} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  scrollView: {
    maxHeight: 300,
  },
  readingItem: {
    marginBottom: 12,
    padding: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  readingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  readingValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  readingTime: {
    fontSize: 12,
    color: '#666',
  },
  iopBar: {
    height: 6,
    borderRadius: 3,
  },
  normalIOP: {
    backgroundColor: '#4CAF50',
  },
  highIOP: {
    backgroundColor: '#f44336',
  },
  noData: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    marginVertical: 20,
  },
});

export default IOPHistoryChart;