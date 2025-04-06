import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { db } from '../firebaseConfig';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function AddDonorScreen({ navigation }) {
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [expiryDays, setExpiryDays] = useState('');

  const handleAdd = async () => {
    if (!name || !bloodGroup || !location || !phone || !expiryDays) {
      Alert.alert('Please fill all fields');
      return;
    }

    const donor = {
      name,
      bloodGroup,
      location,
      phone,
      expiryDays: parseInt(expiryDays),
      addedDate: Timestamp.now(),
      expiryDate: Timestamp.fromDate(
        new Date(Date.now() + parseInt(expiryDays) * 24 * 60 * 60 * 1000)
      ),
    };

    try {
      await addDoc(collection(db, 'donors'), donor);
      Alert.alert('✅ Donor added successfully!');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('❌ Error adding donor');
    }
  };

  return (
    <LinearGradient colors={['#fee2e2', '#fef9c3']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.title}>Add New Donor</Text>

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
          keyboardType="numeric"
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

        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Ionicons name="checkmark-done" size={22} color="white" />
          <Text style={styles.buttonText}>Add Donor</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#b91c1c',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: 'center',
    gap: 10,
    elevation: 4,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
