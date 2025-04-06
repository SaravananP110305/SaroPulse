import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { db } from '../firebaseConfig';
import { doc, deleteDoc } from 'firebase/firestore';

export default function DonorProfileScreen({ route, navigation }) {
  const { donor } = route.params;

  const handleUpdate = () => {
    navigation.navigate('DonorsUpdate', { donor });
  };

  const handleDelete = async () => {
    Alert.alert(
      'Confirm Deletion',
      'Are you sure you want to delete this donor?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const donorRef = doc(db, 'donors', donor.id);
              await deleteDoc(donorRef);
              Alert.alert('✅ Success', 'Donor deleted successfully');
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting donor:', error);
              Alert.alert('❌ Error', 'Failed to delete donor');
            }
          },
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>🩸 Donor Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{donor.name}</Text>

        <Text style={styles.label}>Blood Group</Text>
        <Text style={styles.value}>{donor.bloodGroup}</Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{donor.location}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{donor.phone}</Text>

        <Text style={styles.label}>Expiry Days</Text>
        <Text style={styles.value}>{donor.expiryDays}</Text>

        <Text style={styles.label}>Expiry Date</Text>
        <Text style={styles.value}>{donor.expiryDate.toDate().toLocaleDateString()}</Text>
      </View>

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
        <Text style={styles.buttonText}>✏️ Update Donor</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.buttonText}>🗑️ Delete Donor</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#1f2937',
  },
  card: {
    backgroundColor: '#f3f4f6',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: '#111827',
    marginBottom: 4,
  },
  updateButton: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
