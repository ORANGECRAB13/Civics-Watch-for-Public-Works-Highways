/**
 * Infrastructure Monitoring App - Angeles City, Pampanga Map Interface
 * 
 * This app recreates the interface from the provided image with:
 * - Angeles City, Pampanga map location
 * - App header with profile, logo, and filter icons
 * - Search bar for infrastructure/project type search
 * - Live Now toggle functionality for active projects
 * - Current location indicator
 * - Multiple map markers (clusters, active projects, infrastructure types)
 * - Legend showing project status types
 * - Bottom navigation with active map tab
 * 
 * Infrastructure markers include:
 * - Bridges, flood control, roads, utilities
 * - Active projects (red), scheduled projects (orange)
 * - Infrastructure clusters and individual facilities
 * 
 * Note: For better icons, install @expo/vector-icons:
 * npm install @expo/vector-icons
 * Then uncomment the import and replace emoji icons with Ionicons
 */

import * as React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, StatusBar } from 'react-native';
import { GoogleMaps } from 'expo-maps';
import { GoogleMapsColorScheme } from 'expo-maps/build/google/GoogleMaps.types';
// Note: You'll need to install @expo/vector-icons: npm install @expo/vector-icons
// import { Ionicons } from '@expo/vector-icons';

// Import the bridge icon
const bridgeIcon = require('./assets/bridge.png');

export default function HomeScreen() {
  const [liveNow, setLiveNow] = React.useState(true);

  const handlePress = (id: string) => {
    alert(`You pressed marker with id: ${id}`);
  };

  const toggleLiveNow = () => {
    setLiveNow(!liveNow);
  };

  // Create marker with optional icon
  const createMarker = (id: string, title: string, coordinates: { latitude: number; longitude: number }) => {
    const marker: any = {
      id,
      title,
      coordinates,
    };
    
    // Try multiple approaches for the icon
    console.log('Bridge icon object:', bridgeIcon);
    
    // Method 1: Direct require
    marker.icon = bridgeIcon;
    
    // If that doesn't work, try as URI (uncomment if needed)
    // marker.icon = { uri: bridgeIcon };
    
    return marker;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Map background */}
      <GoogleMaps.View
        style={StyleSheet.absoluteFillObject}
        cameraPosition={{
          coordinates: { latitude: 15.1606, longitude: 120.6091 }, // Angeles City, Pampanga coordinates
          zoom: 13,
        }}
        colorScheme={GoogleMapsColorScheme.LIGHT}
        markers={[
          // Test marker with custom icon
          {
            id: '1',
            title: 'Olga dogs house',
            coordinates: { latitude: 15.1706, longitude: 120.6191 },
            icon: bridgeIcon,
          },
          // Test marker without icon to compare
          {
            id: '2',
            title: 'Plappers House',
            coordinates: { latitude: 15.1506, longitude: 120.6251 },
          },
          // Rest of markers with custom icons
          createMarker('3', 'Waste Management Facility', { latitude: 15.1806, longitude: 120.6291 }),
          createMarker('4', 'Water Treatment Plant', { latitude: 15.1906, longitude: 120.6091 }),
          createMarker('5', 'Power Station Upgrade', { latitude: 15.2006, longitude: 120.6191 }),
          createMarker('6', 'Highway Construction', { latitude: 15.1406, longitude: 120.6291 }),
          // Pre-book markers (orange with lightning) - Scheduled Projects
          createMarker('7', 'Scheduled Road Repair', { latitude: 15.1906, longitude: 120.5991 }),
          createMarker('8', 'Planned Bridge Inspection', { latitude: 15.2006, longitude: 120.6091 }),
          // Cluster markers (grey with numbers) - Infrastructure Clusters
          createMarker('9', 'Road Network Cluster 2', { latitude: 15.1706, longitude: 120.6091 }),
          createMarker('10', 'Bridge Cluster 15', { latitude: 15.1606, longitude: 120.5991 }),
          createMarker('11', 'Flood Control Cluster 16', { latitude: 15.1506, longitude: 120.5891 }),
          createMarker('12', 'Utility Cluster 8', { latitude: 15.1406, longitude: 120.5791 }),
          createMarker('13', 'Transport Cluster 4', { latitude: 15.1306, longitude: 120.5691 }),
          createMarker('14', 'Water System Cluster 10', { latitude: 15.1206, longitude: 120.5591 }),
          createMarker('15', 'Power Grid Cluster 6', { latitude: 15.1106, longitude: 120.5491 }),
          createMarker('16', 'Communication Cluster 3', { latitude: 15.1006, longitude: 120.5391 }),
          // Infrastructure type markers (grey with icons)
          createMarker('17', 'Highway Bridge', { latitude: 15.1706, longitude: 120.5891 }),
          createMarker('18', 'Government Building', { latitude: 15.1806, longitude: 120.5991 }),
          createMarker('19', 'Traffic Control Center', { latitude: 15.1606, longitude: 120.6091 }),
          createMarker('20', 'Emergency Services', { latitude: 15.1506, longitude: 120.6191 }),
          createMarker('21', 'Water Pump Station', { latitude: 15.1406, longitude: 120.6291 }),
          createMarker('22', 'Tech Infrastructure', { latitude: 15.1906, longitude: 120.5891 }),
          createMarker('23', 'Public Transport Hub', { latitude: 15.2006, longitude: 120.5991 }),
        ]}
      />



      {/* App Header */}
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

      {/* Current Location Icon */}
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
          <Text style={styles.legendText}>Scheduled</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#808080' }]} />
          <Text style={styles.legendText}>Infrastructure</Text>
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
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // App Header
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appLogo: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#FFD700',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Search Bar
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  // Live Now Toggle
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  liveNowText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginRight: 8,
  },
  closeButton: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Current Location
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  // Legend
  legendContainer: {
    position: 'absolute',
    bottom: 80,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    zIndex: 996,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  // Bottom Navigation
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
    zIndex: 995,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
  },
  activeNavItem: {
    position: 'relative',
  },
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
  // Icon styles
  iconText: {
    fontSize: 16,
    color: '#000',
  },
  navIcon: {
    fontSize: 20,
    color: '#666',
  },
  activeNavIcon: {
    color: '#FF0000',
  },
});
