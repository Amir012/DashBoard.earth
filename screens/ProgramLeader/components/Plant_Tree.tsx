import { FlatList, Text, View, Image } from "react-native";
import React, { useState } from "react";
import Input from "components/Input";
import { Plant_Tree_css } from "./styles";
import Colors from "constants/Colors";
import TitleText from "components/TitleText";
import Typography from "constants/Typography";

const Plant_Tree = (props) => {
  const [MaturityInput, setMaturityInput] = useState("");
  const DATA_FLAT = [
    {
      id: 1,
      label: "Tree Maturity",
    },
    {
      id: 2,
      label: "Tree Species",
    },
  ];

  return (
    <View>
      <TitleText numberOfLines={2} style={[{textTransform: 'uppercase', marginHorizontal:26,color: Colors.mainlyGreen, ...Typography.HeadingMedium}]}>{props?.stepDataValue?.action?.localeStrings?.title}</TitleText>
      <Text style={Plant_Tree_css.Plant_Tree_Heading_Prgraph}>
      {props?.stepDataValue?.action?.localeStrings?.discoveryDescription}
      </Text>
      <FlatList
        data={DATA_FLAT}
        style={{ width: "100%" }}
        keyExtractor={(item: { id: string }) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: any) => (
          <>
            <Input
              label={item.label}
              inputStyle={Plant_Tree_css.Plant_Tree_Input}
              colorProp={Colors.BorderColor}
              textColorProp={Colors.primaryGround900}
              onChangeText={(text) => setMaturityInput(text)}
            />
          </>
        )}
      />

      <Image
        source={require("../../../assets/images/Rectangle777.png")}
        style={Plant_Tree_css.image_Main}
      />
    </View>
  );
};

export default Plant_Tree;
