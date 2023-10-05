import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import CompostMemberAvatars from "./CompostMemberAvatars";
import { branchService } from "services/branch";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";
import { sharingService } from "services/sharing";
import { useQuery } from "@apollo/client";
import { CURRENT_USER_DATA } from "modules/Auth";

const value = [
  {
    __typename: "User",
    displayName: "Roxanne C",
    profilePicture: {
      url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/m5i1t2hnip-picture-1689820854759",
      mime: "image/jpeg",
      filename: "picture-1689820854759",
    },
    id: "dc4aceb1-1144-4e63-7252-c5d1ec272090",
  },
  {
    __typename: "User",
    displayName: "Joris G",
    profilePicture: {
      url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/aqe1xsio5i-screenshot-2023-06-26-at-13.43.01.png",
      mime: "image/png",
      filename: "Screenshot 2023-06-26 at 13.43.01.png",
    },
    id: "dc878de7-281a-4df1-e682-f30fb90baa9f",
  },
  {
    __typename: "User",
    displayName: "Roxanne C",
    profilePicture: {
      url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/m5i1t2hnip-picture-1689820854759",
      mime: "image/jpeg",
      filename: "picture-1689820854759",
    },
    id: "dc4aceb1-1144-4e63-7252-c5d1ec272090",
  },
];

interface Props {
  headerText: string;
  subHeaderText: string;
  buttonText: string;
}

const inviteText = "I'm using Dashboard. Earth to earn rewards for composting. Together, our impact adds up! Will you join me?";

const InviteUsers: React.FC<Props> = ({
  headerText,
  subHeaderText,
  buttonText,
}) => {
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onPress = async () => {
    const url = await branchService.getInviteUrl(loggedInUserId);

    sharingService.share(
      url,
      `Join ${userData?.getCurrentUser?.displayName} on Dashboard. Earth!}`,
      inviteText
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <CompostMemberAvatars
          members={value}
          totalMembers={3}
          imageSize={38}
          imageRadius={30}
        />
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
    backgroundColor: "#F6F7F7",
    flexDirection: "row",
    borderRadius: 16,
  },
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { marginTop: 27 },
  headerText: {
    textAlign: "center",
    paddingHorizontal: 25,
    fontSize: 18,
    color: Colors.primaryGround900,
    fontWeight: "600",
    lineHeight: 21,
  },
  subHeader: { paddingTop: 4 },
  subHeaderText: {
    textAlign: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 16,
    color: Colors.primaryGround900,
    paddingTop: 7,
  },
  buttonContainer: { paddingTop: 20 },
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
