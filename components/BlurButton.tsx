import { Platform, View, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { BlurView } from "@react-native-community/blur";
import { useIsFocused } from "@react-navigation/native";

interface Props {
  onPress: () => void;
  children: any;
}

const BlurButton: React.FC<Props> = ({ onPress, children }) => {
  const isFocused = useIsFocused();
  const [shouldBlur, setShouldBlur] = useState(false);

  useEffect(() => {
    if (isFocused) {
      if (Platform.OS === 'ios') {
        setShouldBlur(true)
      } else {
        // We delay rendering blur on Android because known issue when transitioning between screens
        // https://docs.expo.dev/versions/latest/sdk/blur-view/#known-issues
        setTimeout(() => setShouldBlur(true), 700);
      }
    } else {
      setShouldBlur(false);
    }
  }, [isFocused])

  return (
    <View style={styles.blurOuter}>
      {shouldBlur ? (
        <BlurView
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="white"
        >
          <TouchableOpacity style={styles.blurInner} onPress={onPress}>
            {children}
          </TouchableOpacity>
        </BlurView>
      ) : (
        <TouchableOpacity style={styles.tempButton} onPress={onPress}>
          {children}
        </TouchableOpacity>
      )}
    </View>
  );
};

export const styles = StyleSheet.create({
  tempButton: {
    width: '100%',
    borderRadius: 30,
    backgroundColor: "#b0b1acbb",
    height: 48,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  blurOuter: {
    width: '100%',
    borderRadius: 30,
    height: 48,
    overflow: 'hidden',
    marginTop: 10,
  },
  blurInner: {
    height: 48,
    backgroundColor:"#FFFFFF40",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default BlurButton;
