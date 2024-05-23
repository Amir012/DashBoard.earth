import { Image, View, Text, StyleSheet } from "react-native";

import Colors from "constants/Colors";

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
  return (
    <View style={styles.container}>
      {profilePicture == null || profilePicture == "" ? (
        <View style={[styles.image, styles.noAvatar]} />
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
