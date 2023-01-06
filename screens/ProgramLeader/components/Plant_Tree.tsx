import { FlatList, Text, View } from "react-native";
import React from "react";
import Input from "components/Input";
import { Plant_Tree_css } from "./styles";
import Colors from "constants/Colors";
import TitleText from "components/TitleText";
import { ActivityIndicator } from "react-native-paper";
import { default as ProgressImage } from "react-native-image-progress";

const Plant_Tree = (props) => {

  return (
    <View>
      {/* <TitleText numberOfLines={2} style={[{textTransform: 'uppercase', marginHorizontal:26,color: Colors.mainlyGreen, ...Typography.HeadingMedium}]}>{props?.stepDataValue?.action?.localeStrings?.title}</TitleText> */}
      <Text style={Plant_Tree_css.Plant_Tree_Heading_Prgraph}>
      {props?.stepDataValue?.action?.localeStrings?.discoveryDescription}
      </Text>
      <Input
        label={props?.stepDataValue?.object?.type?.name || "Tree Name"}
        editable={false}
        value={props?.stepDataValue?.object?.name}
        inputStyle={Plant_Tree_css.Plant_Tree_Input}
        colorProp={Colors.BorderColor}
        textColorProp={Colors.black}
      />
      <FlatList
        data={props?.stepDataValue?.object?.objectAttributes?.nodes}
        style={{ width: "100%" }}
        scrollEnabled={false}
        keyExtractor={(item: { id: string }) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: any) => (
          <>
            <Input
              label={item.objectTypeAttribute?.name}
              value={item?.value?.name}
              editable={false}
              inputStyle={Plant_Tree_css.Plant_Tree_Input}
              colorProp={Colors.BorderColor}
              textColorProp={Colors.black}
            />
          </>
        )}
      />
      <ProgressImage
        renderIndicator={() => (
          <ActivityIndicator color={Colors.boldGreenGround} />
        )}
        resizeMode={'cover'}
        style={Plant_Tree_css.image_Main}
        source={{ uri: props?.stepDataValue?.object?.photo?.url }}
        borderRadius={15}
      />
    </View>
  );
};

export default Plant_Tree;
