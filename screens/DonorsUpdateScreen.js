// screens/DonorsUpdateScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { db } from '../firebaseConfig';
import { doc, updateDoc } from 'firebase/firestore';

export default function DonorsUpdateScreen({ route, navigation }) {
  const { donor } = route.params; // Get the donor data passed from the DonorProfileScreen

  // State for updating the donor's details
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
      expiryDate: new Date(Date.now() + parseInt(expiryDays) * 24 * 60 * 60 * 1000), // Update expiry date
    };

    try {
      const donorRef = doc(db, 'donors', donor.id);
      await updateDoc(donorRef, updatedDonor);
      Alert.alert('Donor updated successfully!');
      navigation.goBack(); // Go back to the previous screen
    } catch (error) {
      console.error(error);
      Alert.alert('Error updating donor');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Update Donor</Text>
      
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
      <Button title="Update Donor" onPress={handleUpdate} color="#4CAF50" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: 'white',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    marginBottom: 10,
    padding: 10,
    borderRadius: 8,
  },
});
