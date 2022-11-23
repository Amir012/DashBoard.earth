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
import { reloadAsync, fetchUpdateAsync } from "expo-updates";
interface Props {
  route: any;
  navigation: any;
}

const AppAutoUpdateScreen: React.FC<Props> = () => {
  useEffect(() => {
    Updates();
  });

  const Updates = async () => {
    try {
      const { isNew } = await fetchUpdateAsync();
      if (isNew) {
        await reloadAsync();
      }
    } catch (e) {
      await reloadAsync();
      Updates();
    }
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
          <TitleText style={styles.updateOnboardingText}>
            Please wait...{"\n"}The app is about to {"\n"} update to the latest{" "}
            {"\n"}Version.Please reload your app
          </TitleText>
        </View>
      </ScrollView>
    </View>
  );
};

export default AppAutoUpdateScreen;
