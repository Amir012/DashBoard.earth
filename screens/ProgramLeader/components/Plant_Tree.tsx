import { FlatList, Text, View, Image } from "react-native";
import React, { useState } from "react";
import Input from "components/Input";
import { Plant_Tree_css } from "./styles";
import Colors from "constants/Colors";

const Plant_Tree = () => {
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
      <Text style={Plant_Tree_css.Plant_Tree_Heading_Prgraph}>
        {`Verify item submission instructions Lorem ipsum dolor sit amet, consectetuer elit. Donec Ddio. Quisque volutpat Lorem ipsum dolor sit amet.`}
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
