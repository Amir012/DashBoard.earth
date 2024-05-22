import { View, StyleSheet } from "react-native";
import { SvgUri } from "react-native-svg";

import SmallCabbyVector from "../../images/SmallCabbyVector.svg";

export function AvatarPortrait({ src }: { src?: string }) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {src && <SvgUri uri={src} style={styles.image} />}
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
    top: "-20%",
    left: -20,
    right: 0,
  },
  defaultImage: {
    position: "absolute",
    left: "25%",
    bottom: "5%",
  },
});
