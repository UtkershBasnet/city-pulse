import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { AlertCard } from '../components/AlertCard';
import { EMERGENCY_ALERTS } from '../constants/alerts';

export default function AlertsScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.list}>
        {EMERGENCY_ALERTS.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  list: {
    padding: 16
  }
});