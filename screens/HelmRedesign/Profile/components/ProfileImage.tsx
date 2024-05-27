import { useState } from "react";

import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";

import Colors from "constants/Colors";
import { userNameToAvatarImage } from "screens/HelmRedesign/utils/userNameToAvatarImage";
import { PlusVector } from "../../images/PlusVector";

interface ImageWithProgressProps {
  imageUrl: string;
}

const ImageWithProgress = ({ imageUrl }: ImageWithProgressProps) => {
  const [loading, setLoading] = useState(true);

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator color={Colors.boldGreenGround} />}
      <Image
        resizeMode="cover"
        borderRadius={100}
        style={{ width: 90, height: 90, borderRadius: 100 }}
        onLoadEnd={() => {
          setLoading(false);
        }}
        onLoad={() => {
          setLoading(false);
        }}
        onError={() => {
          setLoading(false);
        }}
        source={{
          uri: imageUrl,
        }}
      />
    </View>
  );
};

export function ProfileImage({
  imageUrl,
  displayName,
  handleProfilePicture,
}: {
  imageUrl?: string;
  displayName: string;
  handleProfilePicture: () => void;
}) {
  const PlaceholderProfile = userNameToAvatarImage(displayName, "big");

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleProfilePicture} style={styles.button}>
        {imageUrl ? (
          <ImageWithProgress imageUrl={imageUrl} />
        ) : (
          <PlaceholderProfile style={{ transform: [{ rotateX: "180deg" }] }} />
        )}
        <View style={styles.editProfileImage}>
          <PlusVector color={Colors.impactGreen} size="small" />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  editProfileImage: {
    width: 24,
    height: 24,
    display: "flex",
    flex: 1,
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  button: {
    width: 90,
    height: 90,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
});
