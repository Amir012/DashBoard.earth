import React from "react";
import { View, Text, ScrollView, Image } from "react-native";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Button from "components/Button";

interface Props {
  navigation: any;
}

const DeleteConfirmationScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const handleSubmit = () => {
    const rootNavigation = navigation.getParent();
    rootNavigation?.reset({
      index: 0,
      routes: [{ name: "LoadingScreen" }],
    });
  };

  return (
    <View style={styles.confirmationMain}>
      <ScrollView style={styles.confirmationScroll}>
        <Text style={styles.confirmationTitle}>
          {LanguageTranslation("COME_BACK_SOON", language)}
        </Text>
        <Text style={styles.confirmationDes}>
          {LanguageTranslation("COME_BACK_SOON_SUBTITLE", language)}
        </Text>
        <Image
          resizeMode="contain"
          style={styles.img}
          source={require("assets/images/confirmation.png")}
        />
        <Button
          style={styles.confirmationBtn}
          onPress={handleSubmit}
          labelStyle={styles.button_text}
          label={LanguageTranslation("COME_BACK_SOON_BUTTON", language)}
        />
      </ScrollView>
    </View>
  );
};
export default DeleteConfirmationScreen;
