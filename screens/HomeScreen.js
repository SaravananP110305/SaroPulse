import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation }) {
  return (
    <LinearGradient colors={['#fee2e2', '#fef9c3']} style={styles.container}>
      <Text style={styles.title}>🩸RedPulse</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('AddDonor')}>
          <Ionicons name="person-add" size={40} color="#dc2626" />
          <Text style={styles.cardText}>Add Donor</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('DonorsList')}>
          <Ionicons name="list" size={40} color="#dc2626" />
          <Text style={styles.cardText}>Donors List</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.centerRow}>
        <TouchableOpacity style={styles.adminCard} onPress={() => navigation.navigate('AdminDashboard')}>
          <Ionicons name="settings" size={40} color="#dc2626" />
          <Text style={styles.cardText}>Admin Dashboard</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#b91c1c',
    marginBottom: 40,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
    gap: 20,
  },
  centerRow: {
    marginTop: 30,
    alignItems: 'center',
  },
  card: {
    width: 150,
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  adminCard: {
    width: 170, // ✅ Only Admin card has this width
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  cardText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    color: '#dc2626',
    textAlign: 'center',
  },
});
