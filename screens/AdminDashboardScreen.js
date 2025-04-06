import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, onSnapshot } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';

export default function AdminDashboardScreen() {
  const [donors, setDonors] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'donors'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDonors(data);
    });
    return () => unsub();
  }, []);

  const today = new Date();
  const total = donors.length;
  const active = donors.filter(d => d.expiryDate.toDate() > today).length;
  const expired = donors.filter(d => d.expiryDate.toDate() <= today).length;

  const countByBloodGroup = donors.reduce((acc, donor) => {
    const bg = donor.bloodGroup;
    acc[bg] = (acc[bg] || 0) + 1;
    return acc;
  }, {});

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>

      <View style={styles.cardsContainer}>
        <View style={[styles.card, { backgroundColor: '#fef3c7' }]}>
          <Text style={styles.label}>Total Donors</Text>
          <Text style={styles.value}>{total}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: '#d1fae5' }]}>
          <Text style={styles.label}>Active Donations</Text>
          <Text style={styles.value}>{active}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: '#fee2e2' }]}>
          <Text style={styles.label}>Expired Donations</Text>
          <Text style={styles.value}>{expired}</Text>
        </View>
      </View>

      <View style={[styles.cardWide, { backgroundColor: '#e0f2fe' }]}>
        <Text style={styles.label}>Blood Group Summary</Text>
        {Object.entries(countByBloodGroup).map(([group, count]) => (
          <Text key={group} style={styles.groupText}>{group}: {count}</Text>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AddDonor')}>
        <Text style={styles.buttonText}>Add New Donor</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#2563eb' }]}
        onPress={() => navigation.navigate('DonorsList')}
      >
        <Text style={styles.buttonText}>View Donor List</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  cardWide: {
    width: '100%',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  groupText: {
    fontSize: 15,
    color: '#374151',
    marginTop: 2,
  },
  button: {
    backgroundColor: '#10b981',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
