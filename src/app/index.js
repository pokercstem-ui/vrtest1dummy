import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {/* Fixed Illustrative Map Background (Aberdeen Promenade, Hong Kong) */}
      <View style={[styles.mapCanvas, { width, height }]}>
        {/* Horizontal & Vertical Street Grid */}
        <View style={[styles.roadHorizontal, { top: height * 0.22 }]} />
        <View style={[styles.roadHorizontal, { top: height * 0.38 }]} />
        <View style={[styles.roadHorizontal, { top: height * 0.52 }]} />
        <View style={[styles.roadVertical, { left: width * 0.26, height: height * 0.55 }]} />
        <View style={[styles.roadVertical, { left: width * 0.54, height: height * 0.55 }]} />
        <View style={[styles.roadVertical, { left: width * 0.80, height: height * 0.55 }]} />

        {/* Aberdeen Typhoon Shelter Water Area */}
        <View
          style={[
            styles.harborWater,
            { top: height * 0.55, width, height: height * 0.45 },
          ]}
        />

        {/* Green Park Blocks */}
        <View
          style={[
            styles.parkBlock,
            { top: height * 0.18, left: width * 0.62, width: 90, height: 65 },
          ]}
        />
        <View
          style={[
            styles.parkBlock,
            { top: height * 0.46, left: width * 0.18, width: width * 0.62, height: 34 },
          ]}
        />

        {/* Neighborhood & Water Labels */}
        <Text style={[styles.areaLabel, { top: height * 0.19, left: width * 0.08 }]}>
          香港仔中心
        </Text>
        <Text style={[styles.areaLabel, { top: height * 0.34, left: width * 0.60 }]}>
          黃竹坑
        </Text>
        <Text style={[styles.areaLabel, { top: height * 0.42, left: width * 0.08 }]}>
          香港仔海傍道
        </Text>
        <Text style={[styles.waterLabel, { top: height * 0.61, left: width * 0.33 }]}>
          香港仔避風塘
        </Text>

        {/* Fish Market Pin */}
        <View style={[styles.pinWrapper, { top: height * 0.30, left: width * 0.10 }]}>
          <View style={styles.pinLabel}>
            <Text style={styles.pinLabelText}>香港仔魚類批發市場</Text>
          </View>
          <View style={styles.pinCircle}>
            <Ionicons name="boat" size={14} color="white" />
          </View>
        </View>

        {/* Aberdeen Promenade Pin */}
        <View style={[styles.pinWrapper, { top: height * 0.46, left: width * 0.36 }]}>
          <View style={styles.pinCircle}>
            <Ionicons name="leaf" size={14} color="white" />
          </View>
          <View style={[styles.pinLabel, { marginLeft: 6, marginRight: 0 }]}>
            <Text style={styles.pinLabelText}>香港仔海濱公園</Text>
          </View>
        </View>

        {/* User Blue Location Dot */}
        <View
          style={[
            styles.userLocationOuter,
            { top: height * 0.47, left: width * 0.25 },
          ]}
        >
          <View style={styles.userLocationInner} />
        </View>
      </View>

      {/* Map Watermark Pill */}
      <View style={styles.mapTag}>
        <Text style={styles.mapTagText}>示意地圖 · 香港</Text>
      </View>

      {/* Floating UI Elements */}
      <SafeAreaView style={StyleSheet.absoluteFillObject} pointerEvents="box-none">
        {/* Top Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="在此搜尋"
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
            <Text style={styles.title}>香港仔海濱公園</Text>
            <Text style={styles.subtitle}>海濱公園 · 香港</Text>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={styles.viewButton}
            onPress={() => router.push('/detail')}
          >
            <Ionicons name="navigate" size={16} color="white" style={{ marginRight: 6 }} />
            <Text style={styles.viewButtonText}>查看</Text>
          </Pressable>

          <Pressable style={styles.saveButton}>
            <Ionicons name="bookmark-outline" size={16} color="#1E60D9" style={{ marginRight: 6 }} />
            <Text style={styles.saveButtonText}>儲存</Text>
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
    position: 'absolute',
    top: 0,
    left: 0,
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
    width: 12,
    backgroundColor: '#FFFFFF',
  },
  harborWater: {
    position: 'absolute',
    left: 0,
    backgroundColor: '#CFE4F7',
  },
  parkBlock: {
    position: 'absolute',
    backgroundColor: '#CBE6CD',
    borderRadius: 6,
  },
  areaLabel: {
    position: 'absolute',
    fontSize: 11,
    fontWeight: '700',
    color: '#8E8E88',
    letterSpacing: 1,
  },
  waterLabel: {
    position: 'absolute',
    fontSize: 11,
    fontWeight: '700',
    color: '#6A94BD',
    letterSpacing: 1,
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
    elevation: 2,
  },
  pinLabelText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222',
  },
  userLocationOuter: {
    position: 'absolute',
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
    bottom: 205,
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
    bottom: 205,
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