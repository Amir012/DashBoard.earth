import { View, Text } from "react-native";
import CompostMemberAvatars from "components/CompostMemberAvatars";

interface Props {
    members: any[];
    totalMembers: number;
    description: string;
}

const SocialActionsBadge = ({ members, totalMembers, description }: Props) => {
  return (
    <View style={{ flexDirection: "row" }}>
      <CompostMemberAvatars
        members={members}
        totalMembers={totalMembers}
        imageSize={24}
        imageRadius={30}
        descriptionStyle={{
            color: "#253837",
            fontFamily: "gilroy-semibold",
            fontSize: 14,
            fontWeight: "600",
            lineHeight: 16,
        }}
      />
      <Text
        style={{
          color: "#253837",
          fontFamily: "gilroy-semibold",
          fontSize: 14,
          fontWeight: "600",
          lineHeight: 16,
        }}
      >
        {description}
      </Text>
    </View>
  );
};

export default SocialActionsBadge;
