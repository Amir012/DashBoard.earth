import React, { useEffect } from "react";
import { ScrollView, View, Image, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Updates from "expo-updates";
import Header from "components/Header";
import TitleText from "components/TitleText";
import { images } from "assets/images";
import { styles } from "./styles";
import Colors from "constants/Colors";
import ActionsNavigator from "navigation/tabs/actions";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  route: any;
  navigation: any;
}

const AppAutoUpdateScreen: React.FC<Props> = () => {
  useEffect(() => {
    (async () => {
      try {
        const { isNew } = await Updates.fetchUpdateAsync();
        if (isNew) {
          await Updates.reloadAsync();
        }
      } catch (e) {
        // await Updates.reloadAsync();
      }
    })();
  });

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
          <TitleText style={styles.updateOnboardingText}>
            Please wait...{"\n"}The app is about to {"\n"} update to the latest{" "}
            {"\n"}Version.
          </TitleText>
        </View>
      </ScrollView>
    </View>
  );
};
export default AppAutoUpdateScreen;
