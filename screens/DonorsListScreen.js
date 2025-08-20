import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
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
  const [sortOption, setSortOption] = useState('name'); // NEW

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

  const getRemainingPercent = (donor) => {
    const total = donor.expiryDays;
    const daysLeft = Math.max(
      0,
      Math.round((donor.expiryDate.toDate() - new Date()) / (1000 * 60 * 60 * 24))
    );
    return Math.round((daysLeft / total) * 100);
  };

  // --- NEW sort function
  const sortDonors = (donorsList) => {
    let sortedList = [...donorsList];
    if (sortOption === 'name') {
      sortedList.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === 'bloodGroup') {
      sortedList.sort((a, b) => a.bloodGroup.localeCompare(b.bloodGroup));
    } else if (sortOption === 'expiry') {
      sortedList.sort((a, b) => {
        const aPercent = getRemainingPercent(a);
        const bPercent = getRemainingPercent(b);
        return aPercent - bPercent; // Low expiry % first
      });
    }
    return sortedList;
  };

  const filteredDonors = sortDonors(
    donors.filter((donor) =>
      donor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.bloodGroup?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.phone?.includes(searchQuery)
    )
  );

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

        <View style={styles.sortOptions}>
          <TouchableOpacity
            style={[styles.sortButton, sortOption === 'name' && styles.activeSortButton]}
            onPress={() => setSortOption('name')}
          >
            <Ionicons name="person-outline" size={18} color={sortOption === 'name' ? 'white' : '#000'} />
            <Text style={[styles.sortButtonText, sortOption === 'name' && styles.activeSortButtonText]}>
              Name
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.sortButton, sortOption === 'bloodGroup' && styles.activeSortButton]}
            onPress={() => setSortOption('bloodGroup')}
          >
            <Ionicons name="medkit-outline" size={18} color={sortOption === 'bloodGroup' ? 'white' : '#000'} />
            <Text style={[styles.sortButtonText, sortOption === 'bloodGroup' && styles.activeSortButtonText]}>
              Blood Group
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.sortButton, sortOption === 'expiry' && styles.activeSortButton]}
            onPress={() => setSortOption('expiry')}
          >
            <Ionicons name="calendar-outline" size={18} color={sortOption === 'expiry' ? 'white' : '#000'} />
            <Text style={[styles.sortButtonText, sortOption === 'expiry' && styles.activeSortButtonText]}>
              Expiry %
            </Text>
          </TouchableOpacity>
        </View>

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
              <Text
                style={[
                  styles.percent,
                  getRemainingPercent(item) === 0 && styles.expired // Add red color for expired blood
                ]}
              >
                {getRemainingPercent(item)}%
              </Text>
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
    paddingTop: 40,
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
  sortOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  sortButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
    minWidth: 90,
  },
  activeSortButton: {
    backgroundColor: '#dc2626', // Red background for active button
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 4,
    elevation: 5,
  },
  sortButtonText: {
    fontSize: 14,
    color: '#000', // Default color for text
    fontWeight: 'bold',
  },
  activeSortButtonText: {
    color: '#fff', // White text color for active button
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
  expired: {
    color: '#dc2626', // Red color for expired blood
  },
});
