import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

// Paste your raw.githubusercontent.com URL for aberdeen-360.jpg here
const PANORAMA_IMAGE_URL = 'https://raw.githubusercontent.com/pokercstem-ui/geminiaiediarydemo/refs/heads/main/aberdeen-360.jpg?token=GHSAT0AAAAAAETNBPOLXBYCY7DOSC6Z4AOY2Y4AVCA';

const PANNELLUM_VIEWER_URL = `https://cdn.pannellum.org/2.5/pannellum.htm#panorama=${encodeURIComponent(
  PANORAMA_IMAGE_URL
)}&autoLoad=true&yaw=-45`;

const DIALOGUE_LINES = [
  '歡迎來到香港仔魚類批發市場街渡碼頭！拖動畫面即可探索 360° 海濱全景。',
  '望向避風塘對岸，你可以看到傳統漁船和舢舨在海面上穿梭往來。',
  '沿著這條海濱長廊漫步，吹著海風欣賞鴨脷洲的沿岸風光。',
];

export default function VRScreen() {
  const router = useRouter();
  const [lineIndex, setLineIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const handleNextDialogue = () => {
    Speech.stop();
    setIsSpeaking(false);
    setLineIndex((prev) => (prev + 1) % DIALOGUE_LINES.length);
  };

  const handleSpeakCantonese = () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      return;
    }

    Speech.stop();
    setIsSpeaking(true);
    Speech.speak(DIALOGUE_LINES[lineIndex], {
      language: 'zh-HK',
      rate: 0.95,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <View style={styles.container}>
      {/* Original URL-based 360° layer */}
      {Platform.OS === 'web' ? (
        <iframe
          src={PANNELLUM_VIEWER_URL}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="360° 全景檢視器"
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

      {/* Top-Left Back Button */}
      <Pressable
        style={styles.backButton}
        onPress={() => {
          Speech.stop();
          router.back();
        }}
      >
        <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
      </Pressable>

      {/* Bottom Dialogue Bar */}
      <View style={styles.dialogueRow} pointerEvents="box-none">
        <Pressable
          style={styles.avatarCircle}
          onPress={handleNextDialogue}
        >
          <Text style={styles.avatarEmoji}>👩🏻</Text>
        </Pressable>

        <View style={styles.bubbleWrapper}>
          <View style={styles.tailBorder} />
          <View style={styles.tailFill} />

          <View style={styles.speechBubble}>
            {/* Cantonese TTS Speaker Button */}
            <Pressable
              style={[
                styles.soundButton,
                isSpeaking && styles.soundButtonActive,
              ]}
              onPress={handleSpeakCantonese}
              hitSlop={8}
            >
              <Ionicons
                name={isSpeaking ? 'volume-high' : 'volume-medium'}
                size={24}
                color={isSpeaking ? '#1E60D9' : '#111111'}
              />
            </Pressable>

            {/* Dialogue Text */}
            <Pressable
              style={styles.dialogueContent}
              onPress={handleNextDialogue}
            >
              <Text style={styles.dialogueText}>
                {DIALOGUE_LINES[lineIndex]}
              </Text>
              <Text style={styles.nextHint}>
                {lineIndex + 1}/{DIALOGUE_LINES.length} ▸
              </Text>
            </Pressable>
          </View>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderRightWidth: 5,
    borderColor: '#000000',
    paddingVertical: 10,
    paddingLeft: 12,
    paddingRight: 16,
  },
  soundButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: '#F3F4F6',
  },
  soundButtonActive: {
    backgroundColor: '#E5EEFF',
  },
  dialogueContent: {
    flex: 1,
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