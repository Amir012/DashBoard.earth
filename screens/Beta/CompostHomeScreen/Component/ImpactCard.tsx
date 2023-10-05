import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import { styles } from "../styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";

interface Props {
  navigation: any;
  image: any;
  ImageStyle: any;
  route: any;
  title: any;
  text: any;
  selectedItem?: any;
}
const ImpactCard: React.FC<Props> = ({
  navigation,
  image,
  ImageStyle,
  title,
  text,
  selectedItem,
}) => {
  const language = useRecoilValue(LanguageData);
  return (
    <View
      style={{
        flex: 1,
        marginTop: 10,
        marginHorizontal: 16,
        height: 324,
        backgroundColor: "#EEEFEF",
        borderRadius: 16,
        justifyContent: "center", 
        alignItems: "center" 
      }}
    >
        {!ImageStyle ? (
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
              style={{
                height: 44,
                width: 44,
                alignSelf: "center",
                justifyContent: "center",
              }}
              source={image}
            />
          </View>
        ) : (
          <Image style={ImageStyle} source={image} />
        )}
        <View style={{ marginTop: 30 }}>
          <Text
            style={[
              selectedItem === 1
                ? styles.YourImpact_card_Text_selcted
                : styles.YourImpact_card_Text,
            ]}
          >
            {LanguageTranslation(title, language) || title}
          </Text>
          <Text
            style={[
              selectedItem === 1
                ? styles.YourImpact_card_text_selected
                : styles.YourImpact_card_text_2,
            ]}
          >
            {LanguageTranslation(text, language) || text}
          </Text>
        </View>
    </View>
  );
};
export default ImpactCard;
