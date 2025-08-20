import React, { useState } from 'react';
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { db } from '../firebaseConfig';
import { doc, updateDoc, deleteDoc, Timestamp } from 'firebase/firestore';

export default function DonorDetailScreen({ route, navigation }) {
  const donor = route.params.donor;
  const [name, setName] = useState(donor.name);
  const [bloodGroup, setBloodGroup] = useState(donor.bloodGroup);
  const [location, setLocation] = useState(donor.location);
  const [phone, setPhone] = useState(donor.phone);
  const [expiryDays, setExpiryDays] = useState(donor.expiryDays.toString());

  const handleUpdate = async () => {
    if (!name || !bloodGroup || !location || !phone || !expiryDays) {
      Alert.alert("❗ Please fill all fields.");
      return;
    }

    const expiry = Timestamp.fromDate(
      new Date(
        donor.addedDate.toDate().getTime() +
          parseInt(expiryDays) * 24 * 60 * 60 * 1000
      )
    );

    const updatedData = {
      name,
      bloodGroup,
      location,
      phone,
      expiryDays: parseInt(expiryDays),
      expiryDate: expiry,
    };

    try {
      await updateDoc(doc(db, 'donors', donor.id), updatedData);
      Alert.alert("✅ Donor updated successfully.");
      navigation.goBack();
    } catch (error) {
      Alert.alert("❌ Update failed");
      console.error(error);
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "⚠️ Confirm Deletion",
      `Are you sure you want to delete ${donor.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: handleDelete, style: "destructive" },
      ]
    );
  };

  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, 'donors', donor.id));
      Alert.alert("🗑️ Donor deleted.");
      navigation.goBack();
    } catch (error) {
      Alert.alert("❌ Delete failed");
      console.error(error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Edit Donor</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />

          <Text style={styles.label}>Blood Group</Text>
          <TextInput style={styles.input} value={bloodGroup} onChangeText={setBloodGroup} />

          <Text style={styles.label}>Location</Text>
          <TextInput style={styles.input} value={location} onChangeText={setLocation} />

          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Expiry (in Days)</Text>
          <TextInput
            style={styles.input}
            value={expiryDays}
            onChangeText={setExpiryDays}
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Update Donor</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={confirmDelete}>
          <Text style={styles.buttonText}>Delete Donor</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#f9fafb',
    padding: 20,
    borderRadius: 16,
    elevation: 3,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  updateButton: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: '#dc2626',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
