import { Image, View, Text, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import { userNameToAvatarImage } from "screens/HelmRedesign/utils/userNameToAvatarImage";

export type SocialProofProps = {
  detail: string;
  profilePicture?: string | null;
  userName: string;
};

export function SocialProof({
  detail,
  profilePicture,
  userName,
}: SocialProofProps) {
  const PlaceholderProfile = userNameToAvatarImage(userName, "small");

  return (
    <View style={styles.container}>
      {profilePicture == null || profilePicture == "" ? (
        <PlaceholderProfile style={{ transform: [{ rotateX: "180deg" }] }} />
      ) : (
        <Image resizeMode="cover" style={styles.image} src={profilePicture} />
      )}
      <Text style={styles.descriptionText} numberOfLines={2}>
        {userName} {detail}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    paddingHorizontal: 12,
  },
  image: {
    height: 28,
    width: 28,
    borderRadius: 40,
    resizeMode: "cover",
  },
  noAvatar: {
    backgroundColor: Colors.iconGray,
  },
  descriptionText: {
    fontFamily: "gilroy-bold",
    color: Colors.black,
    fontSize: 15,
    paddingLeft: 12,
  },
});
