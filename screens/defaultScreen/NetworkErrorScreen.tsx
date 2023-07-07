import React, { useState } from "react";
import { Text } from "react-native";
import Button from "components/Button";
import Screen from "components/Screen";
import Colors from "constants/Colors";
import NetInfo from "@react-native-community/netinfo";
import { reloadAsync } from "expo-updates";
import LoadingButton from "components/LoadinButton";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

interface Props {
  navigation: any;
}

const NetworkErrorScreen: React.FC<Props> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const language = useRecoilValue(LanguageData);
  NetInfo.addEventListener((state) => {
    if (state.isConnected) {
      reloadAsync();
    }
  });

  const HandlePress = () => {
    setLoading(true);
    NetInfo.fetch().then((state) => {
      if (state.isConnected) {
        reloadAsync();
        setLoading(false);
      } else {
        setLoading(false);
      }
    });
  };
  return (
    <Screen
      style={{
        flex: 1,
        backgroundColor: Colors.waterGreen,
        justifyContent: "center",
      }}
    >
      <Text style={styles.title}>
        {LanguageTranslation("NO_INTERNET_TEXT", language) || "No Internet"}
      </Text>
      {loading ? (
        <LoadingButton containerStyle={styles.btn} />
      ) : (
        <Button
          style={styles.btn}
          onPress={HandlePress}
          label={
            LanguageTranslation("NO_INTERNET_CTA", language) || "TRY AGAIN"
          }
        />
      )}
    </Screen>
  );
};
export default NetworkErrorScreen;
