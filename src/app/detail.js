import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PHOTOS = [
  {
    id: '1',
    label: '01 / 03',
    uri: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    label: '02 / 03',
    uri: 'https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    label: '03 / 03',
    uri: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=800&q=80',
  },
];

export default function DetailScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [liked, setLiked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [comment, setComment] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  // Match the 393px phone frame width on desktop web
  const frameWidth = Platform.OS === 'web' ? Math.min(width, 393) : width;
  const cardWidth = frameWidth * 0.82;
  const snapInterval = cardWidth + 12;

  const carouselRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const currentScrollX = useRef(0);

  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    currentScrollX.current = offsetX;
    const index = Math.round(offsetX / snapInterval);
    if (index >= 0 && index < PHOTOS.length) {
      setActiveIndex(index);
    }
  };

  const handleNextPhoto = () => {
    const nextIndex = (activeIndex + 1) % PHOTOS.length;
    carouselRef.current?.scrollTo({
      x: nextIndex * snapInterval,
      animated: true,
    });
    setActiveIndex(nextIndex);
  };

  // Enable mouse click-and-drag scrolling on desktop web
  const webDragProps =
    Platform.OS === 'web'
      ? {
          onMouseDown: (e) => {
            isDragging.current = true;
            startX.current = e.pageX;
            scrollStart.current = currentScrollX.current;
          },
          onMouseMove: (e) => {
            if (!isDragging.current) return;
            e.preventDefault();
            const walk = (e.pageX - startX.current) * 1.2;
            carouselRef.current?.scrollTo({
              x: scrollStart.current - walk,
              animated: false,
            });
          },
          onMouseUp: () => {
            isDragging.current = false;
          },
          onMouseLeave: () => {
            isDragging.current = false;
          },
        }
      : {};

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Custom Top Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="#222" />
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Dolores Park</Text>
            <Text style={styles.headerSubtitle}>City park · San Francisco</Text>
          </View>

          <View style={styles.headerBadge}>
            <Ionicons name="leaf-outline" size={20} color="#157A3F" />
          </View>
        </View>

        {/* Scrollable Main Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Horizontal Image Carousel */}
          <View {...webDragProps} style={styles.carouselWrapper}>
            <ScrollView
              ref={carouselRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={snapInterval}
              decelerationRate="fast"
              onScroll={handleScroll}
              scrollEventThrottle={16}
              contentContainerStyle={styles.carouselContainer}
            >
              {PHOTOS.map((photo) => (
                <View
                  key={photo.id}
                  style={[styles.imageCard, { width: cardWidth }]}
                >
                  <Image
                    source={{ uri: photo.uri }}
                    style={styles.carouselImage}
                    pointerEvents="none"
                  />
                  <View style={styles.counterBadge}>
                    <Text style={styles.counterText}>{photo.label}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Action Row */}
          <View style={styles.actionRow}>
            <Text style={styles.photoRollText}>PHOTO ROLL</Text>

            <Pressable
              style={styles.vrButton}
              onPress={() => router.push('/vr')}
            >
              <Text style={styles.vrButtonText}>View in VR</Text>
            </Pressable>

            <Pressable style={styles.swipeHint} onPress={handleNextPhoto}>
              <Text style={styles.swipeText}>Swipe to browse</Text>
              <Feather name="chevron-right" size={14} color="#888" />
            </Pressable>
          </View>

          {/* Description Card */}
          <View style={styles.descriptionCard}>
            <View style={styles.descriptionHeader}>
              <Text style={styles.authorText}>From Chan Chan Chan</Text>
              <Pressable
                style={styles.readMoreButton}
                onPress={() => setExpanded(!expanded)}
              >
                <Text style={styles.readMoreText}>
                  {expanded ? 'Show less' : 'Read more'}
                </Text>
                <Feather
                  name={expanded ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color="#1E60D9"
                />
              </Pressable>
            </View>

            <Text
              style={styles.descriptionBody}
              numberOfLines={expanded ? undefined : 3}
            >
              This portrays the old days in the Aberdeen Harbour, with fresh
              congee served right on the floating docks and boats. Locals and
              visitors would gather along the hillside and waterfront to enjoy
              the afternoon breeze and panoramic city views.
            </Text>
          </View>
        </ScrollView>

        {/* Sticky Bottom Comment Bar */}
        <View style={styles.bottomBar}>
          <View style={styles.commentInputWrapper}>
            <Ionicons
              name="chatbubble-outline"
              size={18}
              color="#888"
              style={styles.commentIcon}
            />
            <TextInput
              style={styles.commentInput}
              placeholder="Add a comment..."
              placeholderTextColor="#888"
              value={comment}
              onChangeText={setComment}
            />
          </View>

          <Pressable
            style={styles.likeButton}
            onPress={() => setLiked(!liked)}
          >
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={22}
              color="#1E60D9"
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButton: {
    padding: 6,
    marginRight: 10,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  headerBadge: {
    backgroundColor: '#E6F4EA',
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  carouselWrapper: {
    cursor: 'grab',
  },
  carouselContainer: {
    paddingLeft: 20,
    paddingRight: 8,
    paddingTop: 6,
  },
  imageCard: {
    height: 380,
    borderRadius: 18,
    marginRight: 12,
    overflow: 'hidden',
    backgroundColor: '#EAEAEA',
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  counterBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  counterText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 16,
  },
  photoRollText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#888',
    letterSpacing: 0.6,
  },
  vrButton: {
    backgroundColor: '#1E7E48',
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 8,
  },
  vrButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  swipeHint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  swipeText: {
    fontSize: 12,
    color: '#888',
    marginRight: 2,
  },
  descriptionCard: {
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    backgroundColor: '#FAFAFA',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  descriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  authorText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
  },
  readMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readMoreText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E60D9',
    marginRight: 3,
  },
  descriptionBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
  },
  commentInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 24,
    paddingHorizontal: 14,
    height: 44,
    marginRight: 12,
  },
  commentIcon: {
    marginRight: 8,
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: '#222',
    outlineStyle: 'none',
  },
  likeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EDF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});