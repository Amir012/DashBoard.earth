import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

import Colors from "constants/Colors";
import { branchService } from "services/branch";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";
import { sharingService } from "services/sharing";
import { useQuery } from "@apollo/client";
import { CURRENT_USER_DATA } from "modules/Auth";
import Typography from "constants/Typography";
import { appsFlyerService } from "services/appsFlyer";
interface Props {
  headerText: string;
  subHeaderText: string;
  buttonText: string;
  onInvitePress?: () => void;
}

const inviteText =
  "I'm using Dashboard. Earth to earn rewards for composting. Together, our impact adds up! Will you join me?";

const InviteUsers: React.FC<Props> = ({
  headerText,
  subHeaderText,
  buttonText,
  onInvitePress,
}) => {
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onPress = async () => {
    onInvitePress?.();
    if (loggedInUserId) {
      const url = await appsFlyerService.getInviteUrl(loggedInUserId);

      console.log(url);
      sharingService.share(
        url,
        `Join ${userData?.getCurrentUser?.displayName} on Dashboard. Earth!}`,
        inviteText
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatars}>
          <Image
            source={require("../assets/images/TestAvatar3.png")}
            style={[styles.avatar, { left: 0 }]}
          />
          <Image
            source={require("../assets/images/TestAvatar2.png")}
            style={[styles.avatar, { left: 22 }]}
          />
          <Image
            source={require("../assets/images/TestAvatar1.png")}
            style={[styles.avatar, { left: 44 }]}
          />
        </View>
        <View style={styles.header}>
          <Text style={styles.headerText}>{headerText}</Text>
          <View style={styles.subHeader}>
            <Text style={styles.subHeaderText}>{subHeaderText}</Text>
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default InviteUsers;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 16,
  },
  avatars: {
    flexDirection: "row",
    marginTop: 20,
    width: 85,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    borderWidth: 3,
    borderColor: Colors.greyBorderColor,
    width: 38,
    height: 38,
    borderRadius: 30,
    resizeMode: "cover",
    position: "absolute",
  },
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { marginTop: 35 },
  headerText: {
    textAlign: "center",
    paddingHorizontal: 25,
    ...Typography.Invite_heading,
    color: Colors.primaryGround900,
  },
  subHeader: { paddingTop: 4, paddingHorizontal: 25 },
  subHeaderText: {
    textAlign: "center",
    alignSelf: "center",
    ...Typography.Invite_text,
    color: Colors.primaryGround900,
  },
  buttonContainer: { paddingTop: 18 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: Colors.primaryGround900,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 18,
    fontFamily: "gilroy-semibold",
    color: Colors.white,
  },
});
