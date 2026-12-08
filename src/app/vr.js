import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

const PANORAMA_IMAGE_URL = 'https://pannellum.org/images/alma.jpg';

const PANNELLUM_VIEWER_URL = `https://cdn.pannellum.org/2.5/pannellum.htm#panorama=${encodeURIComponent(
  PANORAMA_IMAGE_URL
)}&autoLoad=true`;

const DIALOGUE_LINES = [
  'Welcome to Dolores Park! Drag around to explore the 360° view.',
  'From this hillside, you can catch a clear panoramic view of the San Francisco skyline.',
  'Look toward the palm trees—locals gather along the grass here every sunny afternoon.',
];

export default function VRScreen() {
  const router = useRouter();
  const [lineIndex, setLineIndex] = useState(0);

  const handleNextDialogue = () => {
    setLineIndex((prev) => (prev + 1) % DIALOGUE_LINES.length);
  };

  return (
    <View style={styles.container}>
      {/* Exact working 360° layer (marginBottom: -40 covers the iOS home-bar gap) */}
      {Platform.OS === 'web' ? (
        <iframe
          src={PANNELLUM_VIEWER_URL}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="360 Panorama Viewer"
        />
      ) : (
        <WebView
          source={{ uri: PANNELLUM_VIEWER_URL }}
          style={styles.webview}
          contentInsetAdjustmentBehavior="never"
          javaScriptEnabled={true}
          domStorageEnabled={true}
          scrollEnabled={false}
          bounces={false}
          overScrollMode="never"
        />
      )}

      {/* Top-Left Back Button pinned directly over the 360° view */}
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
      </Pressable>

      {/* Bottom Dialogue Bar pinned directly over the 360° view */}
      <View style={styles.dialogueRow} pointerEvents="box-none">
        <Pressable
          style={styles.avatarCircle}
          onPress={handleNextDialogue}
        >
          <Text style={styles.avatarEmoji}>🧑🏻</Text>
        </Pressable>

        <Pressable
          style={styles.bubbleWrapper}
          onPress={handleNextDialogue}
        >
          <View style={styles.tailBorder} />
          <View style={styles.tailFill} />

          <View style={styles.speechBubble}>
            <Text style={styles.dialogueText}>
              {DIALOGUE_LINES[lineIndex]}
            </Text>
            <Text style={styles.nextHint}>
              {lineIndex + 1}/{DIALOGUE_LINES.length} ▸
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
    marginBottom: -40,
    backgroundColor: '#1A1A1A',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 24,
    left: 18,
    zIndex: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(205, 212, 220, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialogueRow: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 34 : 24,
    left: 18,
    right: 18,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FCE276',
    borderWidth: 2,
    borderColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarEmoji: {
    fontSize: 32,
  },
  bubbleWrapper: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  speechBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderRightWidth: 5,
    borderColor: '#000000',
    paddingTop: 12,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  tailBorder: {
    position: 'absolute',
    left: -10,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderRightWidth: 11,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#000000',
    zIndex: 1,
  },
  tailFill: {
    position: 'absolute',
    left: -7,
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderRightWidth: 9,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#FFFFFF',
    zIndex: 2,
  },
  dialogueText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111111',
    lineHeight: 18,
  },
  nextHint: {
    alignSelf: 'flex-end',
    fontSize: 11,
    fontWeight: '700',
    color: '#666666',
    marginTop: 4,
  },
});