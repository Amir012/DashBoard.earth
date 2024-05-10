import { ImageSourcePropType, Image, View, StyleSheet } from "react-native";

import SmallCabbyVector from "../../images/SmallCabbyVector.svg";

export function AvatarPortrait({
  imageSource,
}: {
  imageSource?: ImageSourcePropType;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.image}>
        {imageSource && (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="contain"
          />
        )}
        {!imageSource && <SmallCabbyVector />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  image: {
    position: "absolute",
    bottom: "-20%",
  },
});
