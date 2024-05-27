import {
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  View,
  StyleSheet,
} from "react-native";
import Button from "components/Button";
import Header from "components/Header";
import TitleText from "components/TitleText";
import { LanguageTranslation } from "utils/LanguageData";
import { useCallback } from "react";
import Constants from "expo-constants";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

const AppUpdateScreen = () => {
  const language = useRecoilValue(LanguageData);

  const updateHandler = useCallback(() => {
    if (Platform.OS === "ios") {
      const APPLE_PACKAGE_NAME = "1444355623"; //APPLE ID HERE
      Linking.openURL(
        `https://apps.apple.com/us/app/apple-store/id${APPLE_PACKAGE_NAME}`
      );
    } else {
      const GOOGLE_PACKAGE_NAME =
        Constants?.manifest2?.extra?.expoClient?.android?.package;
      Linking.openURL(`market://details?id=${GOOGLE_PACKAGE_NAME}`);
    }
  }, []);

  return (
    <SafeAreaView style={styles.updateContainer}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <Header
          title="DASHBOARD.EARTH"
          containerStyle={styles.updateHeader}
          titleStyle={styles.updateHeaderTitle}
        />
        <View style={styles.updateContent}>
          {LanguageTranslation("APPBUILD_UPDATE_MESSAGE", language) ? (
            <TitleText style={styles.updateOnboardingText}>
              {LanguageTranslation("APPBUILD_UPDATE_MESSAGE", language)}
            </TitleText>
          ) : (
            <TitleText style={styles.updateOnboardingText}>
              Please update the app{"\n"} to continue using {"\n"}Dashboard.
              earth
            </TitleText>
          )}
          <View style={styles.updateBottomContent}>
            <Button
              style={{ backgroundColor: Colors.lightGreen }}
              type="primary"
              label={
                LanguageTranslation("APPBUILD_UPDATE_BUTTON", language) ||
                "Update"
              }
              onPress={updateHandler}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AppUpdateScreen;

const styles = StyleSheet.create({
  updateHeader: {
    marginTop: 71,
  },
  updateContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  updateHeaderTitle: {
    ...Typography.SubHeader1,
    color: Colors.primaryGround900,
  },
  updateContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 15,
    marginTop: 65,
  },
  updateBottomContent: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 25,
    marginBottom: 58,
  },
  updateOnboardingText: {
    ...Typography.SubHeader1,
    textAlign: "center",
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textTransform: "none",
  },
});
