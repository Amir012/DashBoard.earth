import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import { styles } from "../styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";

interface Props {
  navigation: any;
  route: any;
}
const ImpactCard: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [selectedItem, setSelectedItem] = useState(null);

  const items = [
    { id: 1, text: "HOME_INDIVIDUAL_IMPACT" },
    { id: 2, text: "HOME_NEIGHBORHOOD_IMPACT" },
    { id: 3, text: "HOME_LA_IMPACT" },
  ];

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
  ];
  useEffect(() => {
    if (selectedItem === null) {
      setSelectedItem(1);
    }
  }, []);
  const handleItemClick = (itemId: any) => {
    setSelectedItem(itemId);
  };
  return (
   <View style={{flex:1}}>

        <View style={{ paddingVertical: 10, paddingHorizontal: 16 }}>
          <View
            style={{
              height: 300,
              width: "100%",
              backgroundColor: "#EEEFEF",
              borderRadius: 16,
            }}
          >
            <View
              style={{ flex: 1, justifyContent: "center", alignItems:'center', }}
            >
              <View
                style={{
                  height: 78,
                  width: 78,
                  backgroundColor: "white",
                  borderRadius: 200,
                  justifyContent: "center",
                }}
              >
                <Image
                  style={{ height: 44, width: 44, alignSelf: "center" }}
                  source={require("../../../../assets/images/PottedPlant.png")}
                />
              </View>
              <View style={{marginTop:30}}>
                <Text style={styles.YourImpact_card_Text}>{LanguageTranslation("HOME_YOUR_IMPACT_EMPTY_STATE_HEADER",language)}</Text>
                <Text style={styles.YourImpact_card_text_2}>{LanguageTranslation("HOME_YOUR_IMPACT_EMPTY_STATE_BODY",language)}</Text>
              </View>
            </View>
          </View>
        </View>
    </View>
  );
};
export default ImpactCard;
