import { Image, View, Text, StyleSheet } from "react-native";

import Colors from "constants/Colors";

export function SocialTruth({
  action,
  avatarUrl,
}: {
  action: string;
  avatarUrl?: string | null;
}) {
  return (
    <View style={styles.container}>
      {avatarUrl == null || avatarUrl == "" ? (
        <View style={styles.noAvatar} />
      ) : (
        <Image
          resizeMode="cover"
          style={styles.image}
          source={{ uri: avatarUrl }}
        />
      )}

      <Text style={styles.descriptionText}>{action}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  image: {
    height: 28,
    width: 28,
    borderRadius: 40,
    resizeMode: "cover",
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
