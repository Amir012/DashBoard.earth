import React from "react";
import { Image, View, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import { File } from "modules/types";
import TitleText from "components/TitleText";
import { stringToColor } from "utils/color";
import Typography from "constants/Typography";

export interface Member {
  id: string;
  displayName: string;
  profilePicture: File;
}

interface Props {
  members: Member[];
  totalMembers: number;
  imageSize: number;
  imageRadius: number;
  membersDescription?: string;
  descriptionStyle?: any;
}

const AVATARS_DISPLAYED = 2;

const CompostMemberAvatars: React.FC<Props> = ({
  members,
  totalMembers,
  imageSize = 0,
  imageRadius = 0,
  membersDescription,
  descriptionStyle,
}) => {
  const moreMembersCount = totalMembers - AVATARS_DISPLAYED;
  const hasMoreMembers = moreMembersCount > 0;
  
  return (
    <View style={styles.container}>
      {members?.length > 0 ? (
        <View
          style={[
            styles.avatarsContainer,
            { width: (members.length - 2) * (imageSize * 0.6) + imageSize },
          ]}
        >
          {members?.slice(0, AVATARS_DISPLAYED).map((member, i) => {
            if (!member) {
              return null;
            }

            return member.profilePicture?.url ? (
              <View
                key={member.id}
                style={[
                  styles.imageBackground,
                  {
                    height: imageSize + 4,
                    width: imageSize + 4,
                    borderRadius: (imageSize + 4) / 2,
                    left: i * (imageSize * 0.6),
                  },
                ]}
              >
                <Image
                  resizeMode="cover"
                  style={[
                    styles.image,
                    {
                      height: imageSize,
                      width: imageSize,
                      borderRadius: imageSize / 2,
                    },
                  ]}
                  key={member.id}
                  source={{ uri: member.profilePicture?.url }}
                />
              </View>
            ) : (
              <View
                key={member.id}
                style={[
                  styles.image,
                  {
                    height: imageSize,
                    width: imageSize,
                    borderRadius: imageSize / 2,
                  },
                  styles.noAvatar,
                  {
                    right: i * 10,
                    backgroundColor: stringToColor(member?.displayName),
                  },
                ]}
              >
                <TitleText style={styles.noAvatarText}>
                  {member?.displayName?.[0]?.toUpperCase()}
                </TitleText>
              </View>
            );
          })}
        </View>
      ) : null}
      <View>
        {hasMoreMembers ? (
          <TitleText style={[styles.descriptionText, descriptionStyle]}>
            {hasMoreMembers && `${totalMembers} `}
            {membersDescription}
          </TitleText>
        ) : (
          <TitleText style={[styles.descriptionText, Typography.Timestamp]}>
            {membersDescription}
          </TitleText>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingLeft:8,
  },
  avatarsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  images: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  imageBackground: {
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.greyBorderColor,
    position: "absolute",
    borderWidth: 4,
  },
  image: {
    width: 30,
    height: 30,
    resizeMode: "cover",
  },
  noAvatarText: {
    textAlign: "center",
    fontSize: 14,
    lineHeight: 28,
  },
  noAvatar: {
    alignItems: "center",
    justifyContent: "center",
  },
  descriptionText: {
    color: Colors.lightGround400,
    justifyContent: "center",
    opacity: 0.7,
    paddingLeft: 8,
  },
});

export default CompostMemberAvatars;
