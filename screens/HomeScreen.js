import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

const cards = [
  {
    title: 'Add Donor',
    icon: 'person-add',
    screen: 'AddDonor',
    image: {
      uri: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymxvb2QlMjBkb25hdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    },
  },
  {
    title: 'Donors List',
    icon: 'list',
    screen: 'DonorsList',
    image: {
      uri: 'https://media.them.us/photos/6387e55753915de3fb39373b/16:9/w_2560%2Cc_limit/1245133907',
    },
  },
  {
    title: 'Admin Dashboard',
    icon: 'settings',
    screen: 'AdminDashboard',
    image: {
      uri: 'https://media.istockphoto.com/id/1212823663/photo/female-doctor-is-checking-blood-bags-in-llaboratory-at-hospital.jpg?s=612x612&w=0&k=20&c=5mp2sorTIgbIfQerDa8lXMJuypOS8FAwhIsGBqlFSeo=',
    },
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {cards.map((card, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => navigation.navigate(card.screen)}
          style={styles.cardWrapper}
          activeOpacity={0.85}
        >
          <ImageBackground
            source={card.image}
            resizeMode="cover"
            style={styles.cardBackground}
            imageStyle={styles.imageStyle}
          >
            <View style={styles.overlay}>
              <View style={styles.rightContent}>
                <Ionicons name={card.icon} size={40} color="#fff" />
                <Text style={styles.cardText}>{card.title}</Text>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    alignItems: 'center',
    gap: 20,
  },
  cardWrapper: {
    width: screenWidth * 0.9,
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  cardBackground: {
    flex: 1,
  },
  imageStyle: {
    borderRadius: 20,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    paddingRight: 20,
    justifyContent: 'center',
    alignItems: 'flex-end', // Align right side
    borderRadius: 20,
  },
  rightContent: {
    alignItems: 'flex-end',
  },
  cardText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'right',
  },
});
