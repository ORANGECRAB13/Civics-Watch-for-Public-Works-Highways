/**
 * Infrastructure Monitoring App - Angeles City, Pampanga Map Interface
 *
 * Features:
 * - Angeles City, Pampanga map location
 * - Custom bridge icon markers (remote PNG)
 * - Header, search bar, legend, and bottom navigation
 * - "Live Now" toggle, current location, and clustering layout
 */

import * as React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, StatusBar, Image } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
// import { Ionicons } from '@expo/vector-icons'; // optional icons

// ✅ Remote image for markers (ensure it opens directly as an image)
const bridgeIcon = {
  uri: 'https://raw.githubusercontent.com/ORANGECRAB13/Civics-Watch-for-Public-Works-Highways/main/assets/bridgeFinal.png',
};

export default function HomeScreen() {
  const [liveNow, setLiveNow] = React.useState(true);

  const toggleLiveNow = () => setLiveNow(!liveNow);

  const handlePress = (id: string) => {
    alert(`You pressed marker with id: ${id}`);
  };

  // Helper for reusable markers
  const createMarker = (
    id: string,
    title: string,
    coordinates: { latitude: number; longitude: number },
    icon = bridgeIcon
  ) => ({
    id,
    title,
    coordinates,
    icon,
  });

  const markers = [
    createMarker('1', 'Olga Dogs House', { latitude: 15.1706, longitude: 120.6191 }),
    createMarker('2', 'Plappers House', { latitude: 15.1506, longitude: 120.6251 }),
    createMarker('3', 'Waste Management Facility', { latitude: 15.1806, longitude: 120.6291 }),
    createMarker('4', 'Water Treatment Plant', { latitude: 15.1906, longitude: 120.6091 }),
    createMarker('5', 'Power Station Upgrade', { latitude: 15.2006, longitude: 120.6191 }),
    createMarker('6', 'Highway Construction', { latitude: 15.1406, longitude: 120.6291 }),
  ];

  

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* ✅ Map using react-native-maps */}
      <MapView
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: 15.1606,
          longitude: 120.6091,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={marker.coordinates}
            title={marker.title}
            onPress={() => handlePress(marker.id)}
            image={marker.icon} // ✅ Works with remote URLs
            anchor={{ x: 0.5, y: 0.5 }} // Center the icon
          >
            <View style={styles.customMarker}>
              <Image 
                source={marker.icon} 
                style={styles.markerImage}
                resizeMode="contain"
              />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Header */}
      <View style={styles.appHeader}>
        <TouchableOpacity style={styles.headerIcon}>
          <Text style={styles.iconText}>👤</Text>
        </TouchableOpacity>
        <View style={styles.appLogo}>
          <View style={styles.logoIcon}>
            <Text style={styles.iconText}>🌙</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.headerIcon}>
          <Text style={styles.iconText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={[styles.iconText, styles.searchIcon]}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search infrastructure or project type"
            placeholderTextColor="#666"
          />
        </View>
      </View>

      {/* Live Now Toggle */}
      <View style={styles.liveNowContainer}>
        <TouchableOpacity style={styles.liveNowToggle} onPress={toggleLiveNow}>
          <Text style={styles.liveNowText}>Live now</Text>
          <TouchableOpacity onPress={toggleLiveNow} style={styles.closeButton}>
            <Text style={styles.iconText}>✕</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </View>

      {/* Current Location */}
      <View style={styles.currentLocationContainer}>
        <TouchableOpacity style={styles.currentLocationIcon}>
          <Text style={styles.iconText}>✈️</Text>
        </TouchableOpacity>
      </View>

      {/* Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FF0000' }]} />
          <Text style={styles.legendText}>Active Projects</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FFA500' }]} />
          <Text style={styles.legendText}>Upcoming Projects</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#808080' }]} />
          <Text style={styles.legendText}>Completed</Text>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>☰</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Text style={[styles.navIcon, styles.activeNavIcon]}>🗺️</Text>
          <View style={styles.activeIndicator} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>♡</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>%</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  appHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 999,
    elevation: 3,
  },
  headerIcon: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  appLogo: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#FFD700',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    position: 'absolute',
    top: 104,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    zIndex: 998,
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 3,
  },
  searchIcon: { marginRight: 12 },
  searchInput: { flex: 1, fontSize: 16, color: '#000' },
  liveNowContainer: {
    position: 'absolute',
    top: 160,
    right: 20,
    zIndex: 997,
  },
  liveNowToggle: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  liveNowText: { fontSize: 14, fontWeight: '600', color: '#000', marginRight: 8 },
  closeButton: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  currentLocationContainer: {
    position: 'absolute',
    top: 160,
    left: 20,
    zIndex: 997,
  },
  currentLocationIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  legendContainer: {
    position: 'absolute',
    bottom: 80,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    zIndex: 996,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  legendDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  legendText: { fontSize: 12, color: '#666', fontWeight: '500' },
  bottomNavigation: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', height: 60 },
  activeNavItem: { position: 'relative' },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -15,
    width: 30,
    height: 3,
    backgroundColor: '#FF0000',
    borderRadius: 2,
  },
  iconText: { fontSize: 16, color: '#000' },
  navIcon: { fontSize: 20, color: '#666' },
  activeNavIcon: { color: '#FF0000' },
  // Custom marker styles for larger icons
  customMarker: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  markerImage: {
    width: 50,
    height: 50,
  },
});
