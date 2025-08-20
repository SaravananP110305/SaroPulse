import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Animated } from "react-native";
import { db } from "../firebaseConfig";
import { collection, onSnapshot } from "firebase/firestore";

export default function AdminDashboardScreen() {
  const [donors, setDonors] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "donors"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDonors(data);
    });

    return () => unsub();
  }, []);

  const today = new Date();
  console.log("Today's Date: ", today);  // Add log to verify today's date

  const total = donors.length;

  // ✅ Correctly calculate active and expired using toDate
  const active = donors.filter((d) => {
    if (d.expiryDate && d.expiryDate.toDate()) {
      console.log(
        `Donor: ${d.name}, Expiry Date: ${d.expiryDate.toDate()}, Today: ${today}`
      ); // Add log to check expiry date
      return d.expiryDate.toDate() > today;
    }
    return false;  // In case expiryDate is not set
  }).length;

  const expired = donors.filter((d) => {
    if (d.expiryDate && d.expiryDate.toDate()) {
      return d.expiryDate.toDate() <= today;
    }
    return false; // In case expiryDate is not set
  }).length;

  // ✅ Count by blood group
  const countByBloodGroup = donors.reduce((acc, donor) => {
    const bg = donor.bloodGroup || "Unknown";
    acc[bg] = (acc[bg] || 0) + 1;
    return acc;
  }, {});

  return (
    <ScrollView style={styles.container}>
      {/* Cards with total stats */}
      <View style={styles.cardsContainer}>
        <View style={[styles.card, { backgroundColor: "#fef3c7" }]}>
          <Text style={styles.label}>Total Donors</Text>
          <Text style={styles.value}>{total}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: "#d1fae5" }]}>
          <Text style={styles.label}>Active Donations</Text>
          <Text style={styles.value}>{active}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: "#fee2e2" }]}>
          <Text style={styles.label}>Expired Donations</Text>
          <Text style={styles.value}>{expired}</Text>
        </View>
      </View>

      <View style={styles.bloodGroupSummaryContainer}>
        <Text style={styles.bloodGroupSummaryTitle}>Blood Group Summary</Text>
        <View style={styles.bloodGroupContainer}>
          {Object.entries(countByBloodGroup).map(([group, count], index) => {
            const percentage = ((count / total) * 100).toFixed(2);
            return (
              <View key={group} style={styles.bloodGroupItem}>
                <View style={styles.bloodGroupRow}>
                  <Text style={styles.bloodGroup}>{group}</Text>
                  <Text style={styles.bloodGroupCount}>
                    No. of Donors: {count}
                  </Text>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${percentage}%` },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 50,
    backgroundColor: "#ffffff",
  },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  value: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#dc2626",
  },
  bloodGroupSummaryContainer: {
    marginBottom: 80,
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 16,
    backgroundColor: "#2563eb",
    paddingHorizontal: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  bloodGroupSummaryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 15,
    textAlign: "center",
  },
  bloodGroupContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
  },
  bloodGroupItem: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 15,
    elevation: 3,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  bloodGroupRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 10,
  },
  bloodGroup: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563eb",
  },
  bloodGroupCount: {
    fontSize: 14,
    color: "#6b7280",
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginTop: 8,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#ef4444",
    borderRadius: 4,
  },
});
