import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WebHomeScreen() {
  const router = useRouter();
  const [zoom, setZoom] = useState(1);

  return (
    <View style={styles.container}>
      {/* Illustrative Map Background (Web Replacement for MapView) */}
      <View style={[styles.mapCanvas, { transform: [{ scale: zoom }] }]}>
        {/* Horizontal & Vertical Street Grid */}
        <View style={[styles.roadHorizontal, { top: '22%' }]} />
        <View style={[styles.roadHorizontal, { top: '38%' }]} />
        <View style={[styles.roadHorizontal, { top: '54%' }]} />
        <View style={[styles.roadHorizontal, { top: '70%' }]} />
        <View style={[styles.roadVertical, { left: '24%' }]} />
        <View style={[styles.roadVertical, { left: '52%' }]} />
        <View style={[styles.roadVertical, { left: '78%' }]} />

        {/* Green Park Blocks */}
        <View style={[styles.parkBlock, { top: '18%', left: '62%', width: 90, height: 70 }]} />
        <View style={[styles.parkBlock, { top: '40%', left: '34%', width: 115, height: 135 }]} />

        {/* Neighborhood Labels */}
        <Text style={[styles.areaLabel, { top: '20%', left: '8%' }]}>DUBOCE TRIANGLE</Text>
        <Text style={[styles.areaLabel, { top: '36%', left: '60%' }]}>MISSION DISTRICT</Text>
        <Text style={[styles.areaLabel, { top: '43%', left: '8%' }]}>THE CASTRO</Text>
        <Text style={[styles.areaLabel, { top: '71%', left: '16%' }]}>NOE VALLEY</Text>

        {/* Mission Playground Pin */}
        <View style={[styles.pinWrapper, { top: '20%', left: '42%' }]}>
          <View style={styles.pinLabel}>
            <Text style={styles.pinLabelText}>Mission Playg.</Text>
          </View>
          <View style={styles.pinCircle}>
            <Ionicons name="leaf" size={14} color="white" />
          </View>
        </View>

        {/* Dolores Park Pin */}
        <View style={[styles.pinWrapper, { top: '42%', left: '36%' }]}>
          <View style={styles.pinCircle}>
            <Ionicons name="leaf" size={14} color="white" />
          </View>
          <View style={[styles.pinLabel, { marginLeft: 6, marginRight: 0 }]}>
            <Text style={styles.pinLabelText}>Dolores Park</Text>
          </View>
        </View>

        {/* User Blue Location Dot */}
        <View style={styles.userLocationOuter}>
          <View style={styles.userLocationInner} />
        </View>
      </View>

      {/* Map Watermark Pill */}
      <View style={styles.mapTag}>
        <Text style={styles.mapTagText}>Illustrative map · San Francisco</Text>
      </View>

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
            <Pressable
              style={styles.controlButton}
              onPress={() => setZoom((z) => Math.min(z + 0.1, 1.3))}
            >
              <Feather name="plus" size={20} color="#333" />
            </Pressable>
            <View style={styles.divider} />
            <Pressable
              style={styles.controlButton}
              onPress={() => setZoom((z) => Math.max(z - 0.1, 0.85))}
            >
              <Feather name="minus" size={20} color="#333" />
            </Pressable>
          </View>
          <Pressable
            style={[styles.controlButton, { marginTop: 10 }]}
            onPress={() => setZoom(1)}
          >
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
    backgroundColor: '#ECECE6',
    overflow: 'hidden',
  },
  mapCanvas: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#ECECE6',
  },
  roadHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: '#FFFFFF',
  },
  roadVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 12,
    backgroundColor: '#FFFFFF',
  },
  parkBlock: {
    position: 'absolute',
    backgroundColor: '#CBE6CD',
    borderRadius: 6,
  },
  areaLabel: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '700',
    color: '#8E8E88',
    letterSpacing: 0.5,
  },
  pinWrapper: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#157A3F',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  pinLabel: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
  },
  pinLabelText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222',
  },
  userLocationOuter: {
    position: 'absolute',
    top: '60%',
    left: '66%',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(30, 96, 217, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userLocationInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1E60D9',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  mapTag: {
    position: 'absolute',
    bottom: 195,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  mapTagText: {
    fontSize: 11,
    color: '#666',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    outlineStyle: 'none',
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
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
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