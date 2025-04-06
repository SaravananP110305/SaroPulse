import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert
} from 'react-native';
import { db } from '../firebaseConfig'; 
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function DonorsListScreen({ navigation }) {
  const [donors, setDonors] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'donors'), orderBy('expiryDate'));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDonors(data);
    });

    return () => unsub();
  }, []);

  const filteredDonors = donors.filter((donor) =>
    donor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    donor.bloodGroup?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    donor.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    donor.phone?.includes(searchQuery)
  );

  const getRemainingPercent = (donor) => {
    const total = donor.expiryDays;
    const daysLeft = Math.max(
      0,
      Math.round((donor.expiryDate.toDate() - new Date()) / (1000 * 60 * 60 * 24))
    );
    return Math.round((daysLeft / total) * 100);
  };

  const exportToPDF = async () => {
    if (filteredDonors.length === 0) {
      Alert.alert('No donors to export');
      return;
    }

    const htmlContent = `
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial; padding: 10px; }
            h1 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #999; padding: 8px; text-align: left; font-size: 12px; }
            th { background-color: #f0f0f0; }
          </style>
        </head>
        <body>
          <h1>Donor List</h1>
          <table>
            <tr>
              <th>Name</th>
              <th>Blood Group</th>
              <th>Location</th>
              <th>Phone</th>
              <th>Expiry Days</th>
            </tr>
            ${filteredDonors.map(d => `
              <tr>
                <td>${d.name}</td>
                <td>${d.bloodGroup}</td>
                <td>${d.location}</td>
                <td>${d.phone}</td>
                <td>${d.expiryDays}</td>
              </tr>`).join('')}
          </table>
        </body>
      </html>
    `;

    try {
      const { uri } = await Print.printToFileAsync({ html: htmlContent });

      const isShareAvailable = await Sharing.isAvailableAsync();
      if (isShareAvailable) {
        await Sharing.shareAsync(uri);
      } else {
        Alert.alert('PDF generated at:', uri);
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
      Alert.alert('Error exporting donor list to PDF');
    }
  };

  return (
    <LinearGradient colors={['#fef2f2', '#fff']} style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.heading}>Donor List</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Search by name, group, location..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <TouchableOpacity style={styles.exportBtn} onPress={exportToPDF}>
          <Ionicons name="document-text-outline" size={20} color="white" />
          <Text style={styles.exportText}>Export as PDF</Text>
        </TouchableOpacity>

        <FlatList
          data={filteredDonors}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 60 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('DonorProfile', { donor: item })}
            >
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.details}>
                  {item.bloodGroup} | {item.location}
                </Text>
              </View>
              <Text style={styles.percent}>{getRemainingPercent(item)}%</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#b91c1c',
    textAlign: 'center',
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  exportBtn: {
    flexDirection: 'row',
    backgroundColor: '#2563eb',
    borderRadius: 10,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 15,
  },
  exportText: {
    color: 'white',
    fontWeight: 'bold',
  },
  item: {
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#dc2626',
  },
  details: {
    fontSize: 14,
    color: '#444',
  },
  percent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22c55e',
  },
});
