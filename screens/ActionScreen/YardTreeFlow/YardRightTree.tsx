import React from "react";
import { ScrollView, TouchableOpacity, Image, Text } from "react-native";
import Colors from "constants/Colors";
import Screen from "components/Screen";
import Button from "components/Button";
import { images } from "assets/images";
import { styles } from "../styles";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";

import { RootStackParamList } from "navigation/types";
import { StackScreenProps } from "@react-navigation/stack";

type Props = StackScreenProps<RootStackParamList, "YardRightTree">;

const YardRightTree: React.FC<Props> = ({ route }) => {
  const { infoData, setVisible, onPressBack, onPress } = route.params;

  const handleSubmit = () => {
    onPress(infoData);
    setVisible(false);
  };

  return (
    <Screen style={styles.rightTreeContainer}>
      <TouchableOpacity
        onPress={() => {
          onPressBack(infoData);
          setVisible(false);
        }}
        style={styles.backButton}
      >
        <Image
          source={images.backIcon}
          style={{ tintColor: Colors.mainlyGreen }}
        />
      </TouchableOpacity>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.rightTreeScroll}
      >
        <Text style={styles.rightTreeTitle}>
          {infoData?.question?.localeStrings?.label}
        </Text>
        <Text style={styles.rightTreeDes}>
          {infoData?.question?.localeStrings?.richDescription}
        </Text>
        {infoData?.question?.image?.url ? (
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator color={Colors.boldGreenGround} />
            )}
            style={styles.rightTreeImage}
            source={{ uri: infoData?.question?.image?.url }}
          />
        ) : null}
        <Button
          label={infoData?.question?.template?.label || "BROWSE TREES"}
          style={styles.rightTreeBtn}
          onPress={handleSubmit}
        />
      </ScrollView>
    </Screen>
  );
};
export default YardRightTree;
