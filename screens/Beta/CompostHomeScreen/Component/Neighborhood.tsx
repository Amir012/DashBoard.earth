import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { styles } from "../styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import Typography from "constants/Typography";
import CompostWhoComplete from "components/CompostWhoComplete";
import Colors from "constants/Colors";
import colors from "native-base/lib/typescript/theme/base/colors";

interface Props {
  image: any;
  ImageStyle: any;
  route: any;
  title: any;
  text: any;
}
const NeighboorhoodCard: React.FC<Props> = ({
  image,
  ImageStyle,
  title,
  text,
}) => {
  const language = useRecoilValue(LanguageData);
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
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingVertical: 10, paddingHorizontal: 16 }}>
        <View
          style={{
            height: 230,
            width: "100%",
            backgroundColor: "#EEEFEF",
            borderRadius: 16,
          }}
        >
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Image
              style={{
                height: 47,
                width: 47,
                alignSelf: "center",
                justifyContent: "center",
              }}
              source={require("../../../../assets/images/Wrench.png")}
            />
            <View style={{ marginTop: 30 }}>
              <Text style={styles.YourImpact_card_Text}>
                {LanguageTranslation(
                  "NEIGHBORHOOD_UNDER_CONSTRUCTION_HEADER",
                  language
                ) || "This area is under construction"}
              </Text>
              <Text style={styles.NeighborHood_text}>
                {LanguageTranslation(
                  "NEIGHBORHOOD_UNDER_CONSTRUCTION_BODY",
                  language
                ) ||
                  "Dashboard.Earth is still experimenting on our Composting Experience. In the future, you’ll be able to see the impact that your neighborhood is having by composting. "}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ paddingVertical: 10, paddingHorizontal: 16 }}>
        <View
          style={{
            height: 230,
            width: "100%",
            backgroundColor: "#EEEFEF",
            borderRadius: 16,
          }}
        >
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <CompostWhoComplete
              completors={value}
              labelStyle={[
                {
                  color: Colors.mainlyBlue,
                  textTransform: "capitalize",
                },
                Typography.memberText,
              ]}
            />
            <View style={{ marginTop: 30 }}>
              <Text style={styles.YourImpact_card_Text}>
                {LanguageTranslation("COMPOST_MVP_INVITE_HEADER", language)}
              </Text>
              <Text style={styles.NeighborHood_text}>
                {LanguageTranslation("COMPOST_MVP_INVITE_BODY", language)}
              </Text>
            </View>
            <TouchableOpacity
              style={{
                marginTop: 10,
                width: "50%",
                height: 40,
                backgroundColor: Colors.primaryGround900,
                borderRadius: 100,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={styles.button_text}>
                {LanguageTranslation("COMPOST_MVP_INVITE_CTA", language)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};
export default NeighboorhoodCard;
