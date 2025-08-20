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
     {/* <Text style={styles.heading}>🩸 Donor Profile</Text> */}

      <View style={styles.card}>
        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Name</Text>
          <Text style={styles.tableValue}>{donor.name}</Text>
        </View>

        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Blood Group</Text>
          <Text style={styles.tableValue}>{donor.bloodGroup}</Text>
        </View>

        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Location</Text>
          <Text style={styles.tableValue}>{donor.location}</Text>
        </View>

        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Phone</Text>
          <Text style={styles.tableValue}>{donor.phone}</Text>
        </View>

        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Expiry Days</Text>
          <Text style={styles.tableValue}>{donor.expiryDays}</Text>
        </View>

        <View style={styles.tableRow}>
          <Text style={styles.tableHeader}>Expiry Date</Text>
          <Text style={styles.tableValue}>{donor.expiryDate.toDate().toLocaleDateString()}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update Donor</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.buttonText}>Delete Donor</Text>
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
    color: '#b91c1c',  // Red heading color to match theme
  },
  card: {
    backgroundColor: '#fef2f2', // Light pink background for card
    padding: 20,
    borderRadius: 16,
    marginTop: 55,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    borderBottomWidth: 1,  // Border between rows
    borderBottomColor: '#ddd', // Light border color between rows
    paddingBottom: 12,  // Space for the bottom border
  },
  tableHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151', // Dark gray color for labels
    width: '40%',
    paddingLeft: 8,  // Padding to align text inside the cell
    borderRightWidth: 1,  // Border between header and value cells
    borderRightColor: '#ddd', // Light border color between header and value
  },
  tableValue: {
    fontSize: 16,
    color: '#111827', // Darker text for values
    width: '55%',
    textAlign: 'left',  // Left-align the values now
    paddingLeft: 8,  // Padding to align text inside the cell
  },
  updateButton: {
    backgroundColor: '#10b981',  // Green button for update
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 4,
  },
  deleteButton: {
    backgroundColor: '#ef4444', // Red button for delete
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
