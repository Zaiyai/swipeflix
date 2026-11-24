import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import {
  Animated,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

interface CopyLinkToastProps {
  visible: boolean;
  /** Increment to restart the toast (and its timer) when copying again while it is visible. */
  trigger?: number;
  message?: string;
  duration?: number;
  onDismiss: () => void;
}

export default function CopyLinkToast({
  visible,
  trigger = 0,
  message = "Link copied!",
  duration = 2200,
  onDismiss,
}: CopyLinkToastProps) {
  const { colors, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const [fade] = useState(() => new Animated.Value(0));
  const [slide] = useState(() => new Animated.Value(-8));

  useEffect(() => {
    if (!visible) return;

    fade.setValue(0);
    slide.setValue(-8);
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [visible, trigger, duration, fade, slide, onDismiss]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View style={styles.backdrop} pointerEvents="box-none">
        <Animated.View
          style={[
            styles.toast,
            {
              top: insets.top + 76,
              backgroundColor: colors.surfaceContainerHigh,
              borderColor: colors.surfaceContainerHighest,
              opacity: fade,
              transform: [{ translateY: slide }],
            },
          ]}
        >
          <Pressable
            onPress={onDismiss}
            style={({ pressed }) => [styles.pressable, pressed && { opacity: 0.8 }]}
            accessibilityRole="button"
            accessibilityLabel={message}
          >
            <View
              style={[
                styles.iconBox,
                { backgroundColor: colors.primaryContainer + "33" },
              ]}
            >
              <Ionicons name="checkmark" size={16} color={colors.primaryContainer} />
            </View>
            <View style={styles.copy}>
              <Text
                style={[
                  styles.title,
                  { fontFamily: typography.bodyMd.fontFamily },
                ]}
              >
                {message}
              </Text>
              <Text
                style={[
                  styles.subtitle,
                  { fontFamily: typography.bodySm.fontFamily },
                ]}
              >
                Share the code with your friends
              </Text>
            </View>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
  },
  toast: {
    position: "absolute",
    alignSelf: "center",
    marginHorizontal: 16,
    minWidth: 248,
    maxWidth: 320,
    borderRadius: 14,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  pressable: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#ffffff",
  },
  subtitle: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.6)",
  },
});
