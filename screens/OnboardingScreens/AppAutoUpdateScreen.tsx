import React, { useEffect } from "react";
import { ScrollView, View } from "react-native";
import * as Updates from "expo-updates";
import Header from "components/Header";
import TitleText from "components/TitleText";
import { styles } from "./styles";
import Colors from "constants/Colors";
import { reloadAsync, fetchUpdateAsync } from "expo-updates";
import Button from "components/Button";
import LoadingButton from "components/LoadinButton";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
interface Props {
  route: any;
  navigation: any;
}

const AppAutoUpdateScreen: React.FC<Props> = () => {
  const [loading, setLoading] = React.useState(true);
  const language = useRecoilValue(LanguageData);

  useEffect(() => {
    Updates();
  }, []);

  const Updates = async () => {
    try {
      await fetchUpdateAsync();
      await reloadAsync();
      setLoading(false);
    } catch (e) {
      await reloadAsync();
    }
  };

  const onPress = async () => {
    setLoading(true);
    await reloadAsync();
  };

  return (
    <View style={styles.updateContainer}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: Colors.warmNeutralGround,
        }}
        bounces={false}
      >
        <Header
          title="DASHBOARD.EARTH"
          containerStyle={styles.updateHeader}
          titleStyle={styles.updateHeaderTitle}
        />
        <View style={{ marginTop: 71 }}>
          {LanguageTranslation("OTA_UPDATE_MESSAGE", language) ? (
            <TitleText style={styles.updateOnboardingText}>
              {LanguageTranslation("OTA_UPDATE_MESSAGE", language)}
            </TitleText>
          ) : (
            <TitleText style={styles.updateOnboardingText}>
              Please wait...{"\n"}The app is about to {"\n"} update to the
              latest {"\n"}Version.
            </TitleText>
          )}
        </View>

        {loading ? (
          <LoadingButton containerStyle={styles.reloadButton} />
        ) : (
          <Button
            label={
              LanguageTranslation("OTA_UPDATE_BUTTON", language) ||
              "Please Reload"
            }
            style={styles.reloadButton}
            onPress={onPress}
          />
        )}
      </ScrollView>
    </View>
  );
};

export default AppAutoUpdateScreen;
