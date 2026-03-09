import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PayrollBatchSettings() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PayrollBatchSettings Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
});
