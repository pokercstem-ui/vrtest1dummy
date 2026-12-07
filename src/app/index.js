import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Full Screen Map */}
      <MapView 
        style={StyleSheet.absoluteFillObject}
        initialRegion={{
          latitude: 37.7597, // Dolores Park coordinates
          longitude: -122.4271,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
      >
        <Marker coordinate={{ latitude: 37.7597, longitude: -122.4271 }} />
      </MapView>

      {/* Floating UI Elements */}
      <SafeAreaView style={StyleSheet.absoluteFillObject} pointerEvents="box-none">
        
        {/* Top Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search here" 
            placeholderTextColor="#666"
          />
        </View>

        {/* Map Control Buttons (Right Side) */}
        <View style={styles.mapControls}>
          <View style={styles.zoomControls}>
            <Pressable style={styles.controlButton}>
              <Feather name="plus" size={20} color="#333" />
            </Pressable>
            <View style={styles.divider} />
            <Pressable style={styles.controlButton}>
              <Feather name="minus" size={20} color="#333" />
            </Pressable>
          </View>
          <Pressable style={[styles.controlButton, { marginTop: 10 }]}>
            <Feather name="crosshair" size={20} color="#1E60D9" />
          </Pressable>
        </View>
      </SafeAreaView>

      {/* Bottom Info Card */}
      <View style={styles.bottomCard}>
        <View style={styles.cardHeader}>
          <View style={styles.iconBadge}>
            <Ionicons name="leaf-outline" size={18} color="#157A3F" />
          </View>
          <View>
            <Text style={styles.title}>Dolores Park</Text>
            <Text style={styles.subtitle}>City park · San Francisco</Text>
          </View>
        </View>
        
        <View style={styles.buttonRow}>
          <Pressable 
            style={styles.viewButton}
            onPress={() => router.push('/detail')}
          >
            <Ionicons name="navigate" size={16} color="white" style={{ marginRight: 6 }} />
            <Text style={styles.viewButtonText}>View</Text>
          </Pressable>
          
          <Pressable style={styles.saveButton}>
            <Ionicons name="bookmark-outline" size={16} color="#1E60D9" style={{ marginRight: 6 }} />
            <Text style={styles.saveButtonText}>Save</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  mapControls: {
    position: 'absolute',
    right: 20,
    bottom: 200,
    alignItems: 'center',
  },
  zoomControls: {
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  controlButton: {
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 10,
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconBadge: {
    backgroundColor: '#E6F4EA',
    padding: 10,
    borderRadius: 8,
    marginRight: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewButton: {
    backgroundColor: '#1E60D9',
    flex: 1,
    flexDirection: 'row',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  viewButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#E5EEFF',
    flex: 1,
    flexDirection: 'row',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  saveButtonText: {
    color: '#1E60D9',
    fontWeight: '600',
    fontSize: 16,
  },
});