// screens/DonorsUpdateScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { db } from '../firebaseConfig';
import { doc, updateDoc } from 'firebase/firestore';

export default function DonorsUpdateScreen({ route, navigation }) {
  const { donor } = route.params;

  const [name, setName] = useState(donor.name);
  const [bloodGroup, setBloodGroup] = useState(donor.bloodGroup);
  const [location, setLocation] = useState(donor.location);
  const [phone, setPhone] = useState(donor.phone);
  const [expiryDays, setExpiryDays] = useState(donor.expiryDays.toString());

  const handleUpdate = async () => {
    if (!name || !bloodGroup || !location || !phone || !expiryDays) {
      Alert.alert('Please fill all fields');
      return;
    }

    const updatedDonor = {
      name,
      bloodGroup,
      location,
      phone,
      expiryDays: parseInt(expiryDays),
      expiryDate: new Date(Date.now() + parseInt(expiryDays) * 24 * 60 * 60 * 1000),
    };

    try {
      const donorRef = doc(db, 'donors', donor.id);
      await updateDoc(donorRef, updatedDonor);
      Alert.alert('Donor updated successfully!');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Error updating donor');
    }
  };

  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>🩸 Update Donor</Text> */}

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Blood Group"
        style={styles.input}
        value={bloodGroup}
        onChangeText={setBloodGroup}
      />
      <TextInput
        placeholder="Location"
        style={styles.input}
        value={location}
        onChangeText={setLocation}
      />
      <TextInput
        placeholder="Phone"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        placeholder="Expiry Days"
        style={styles.input}
        keyboardType="numeric"
        value={expiryDays}
        onChangeText={setExpiryDays}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update Donor</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fef2f2', // Light pink background to match theme
    paddingHorizontal: 20,
    paddingTop: 50,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#b91c1c', // Dark red color
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#111827',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  button: {
    width: '100%',
    backgroundColor: '#dc2626', // Red matching your main theme
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
