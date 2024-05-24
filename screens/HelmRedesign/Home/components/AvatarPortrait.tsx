import { View, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { SvgUri } from "react-native-svg";

import SmallCabbyVector from "../../images/SmallCabbyVector.svg";

export function AvatarPortrait({
  src,
  style,
}: {
  src?: string | null;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {src != null && src != "" && (
          <SvgUri uri={src} style={[styles.image, style]} />
        )}
        {!src && (
          <View style={styles.defaultImage}>
            <SmallCabbyVector />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
    left: -1,
  },
  defaultImage: {
    position: "absolute",
    left: "25%",
    bottom: "5%",
  },
});
