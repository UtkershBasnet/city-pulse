import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { StorageService } from '../services/storage';
import { CITIES } from '../constants/cities';

export default function CitySelectionScreen() {
  const router = useRouter();

  useEffect(() => {
    checkSavedCity();
  }, []);

  const checkSavedCity = async () => {
    const savedCity = await StorageService.getSelectedCity();
    if (savedCity) {
      router.replace('/news-feed');
    }
  };

  const selectCity = async (city: string) => {
    await StorageService.saveSelectedCity(city);
    router.replace('/news-feed');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>City Pulse</Text>
        <Text style={styles.subtitle}>Select your city to get started</Text>
      </View>

      <ScrollView style={styles.cityList}>
        {CITIES.map((city) => (
          <TouchableOpacity
            key={city}
            style={styles.cityCard}
            onPress={() => selectCity(city)}
          >
            <Text style={styles.cityName}>{city}</Text>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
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
  header: {
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280'
  },
  cityList: {
    padding: 16
  },
  cityCard: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2
  },
  cityName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937'
  },
  arrow: {
    fontSize: 24,
    color: '#3b82f6'
  }
});
