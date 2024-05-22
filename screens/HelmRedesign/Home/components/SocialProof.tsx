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
        <View style={styles.noAvatar} />
      ) : (
        <Image resizeMode="cover" style={styles.image} src={profilePicture} />
      )}
      <Text style={styles.descriptionText}>
        {userName} {detail}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    marginTop: 10,
  },
  image: {
    height: 28,
    width: 28,
    borderRadius: 40,
    resizeMode: "cover",
    marginRight: 10,
    flexBasis: 28,
  },
  noAvatar: {
    height: 28,
    width: 28,
    borderRadius: 40,
    backgroundColor: Colors.iconGray,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  descriptionText: {
    fontFamily: "gilroy-bold",
    color: Colors.black,
    fontSize: 15,
  },
});
