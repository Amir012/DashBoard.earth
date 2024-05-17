import React, { memo } from "react";
import { View, StyleSheet } from "react-native";
import TitleText from "components/TitleText";
import Colors from "constants/Colors";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
interface Props {
  profilePicture?: any;
  displayName?: string;
  Styles?: any;
  textStyles?: any;
}

const UserPick: React.FC<Props> = ({
  Styles = null,
  profilePicture = undefined,
  displayName,
  textStyles = null,
}) => {
  if (displayName) {
    const array = displayName.split(" ");
    const firstLetter = array[0]?.charAt(0)?.toUpperCase();
    const secondLetter = array[1]?.charAt(0)?.toUpperCase();
    return profilePicture && profilePicture.url ? (
      <ProgressImage
        renderIndicator={() => (
          <ActivityIndicator color={Colors.boldGreenGround} />
        )}
        style={(styles.image, Styles)}
        source={{ uri: profilePicture?.url }}
        borderRadius={100}
      />
    ) : (
      <View style={Styles ? { ...Styles } : styles.container}>
        <TitleText
          style={
            textStyles
              ? (styles.shortageText, styles.color, textStyles)
              : (styles.shortageText, styles.color)
          }
        >
          {firstLetter + secondLetter}
        </TitleText>
      </View>
    );
  }
  return null;
};

const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 56,
    borderRadius: 27,
    borderWidth: 3,
    borderColor: Colors.tagText,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.contrastBlueNotForGround,
  },
  color: {
    color: Colors.black,
  },
  image: {
    width: 26,
    height: 26,
    borderRadius: 27,
    borderWidth: 3,
    borderColor: Colors.tagText,
  },
  shortageText: {
    fontSize: 20,
    color: Colors.black,
  },
});

export default memo(UserPick);
