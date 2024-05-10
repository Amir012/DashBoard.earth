import { TouchableOpacity, StyleSheet, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { default as ProgressImage } from "react-native-image-progress";

import Colors from "constants/Colors";
import { Initials } from "../../components/Initials";
import { PlusVector } from "../../images/PlusVector";

export function ProfileImage({
  imageUrl,
  displayName,
}: {
  imageUrl?: string;
  displayName: string;
}) {
  const handleProfilePicture = () => {
    // navigation.navigate("userAvatarScreen", {
    //   userImpactData,
    //   loggedInUserId,
    // });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleProfilePicture} style={styles.button}>
        {imageUrl ? (
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator color={Colors.boldGreenGround} />
            )}
            resizeMode="cover"
            borderRadius={100}
            source={{
              uri: imageUrl,
            }}
          />
        ) : (
          <Initials name={displayName} />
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
