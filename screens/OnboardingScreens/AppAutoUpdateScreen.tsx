import React, { useCallback, useEffect } from "react";
import { ScrollView, View, Image, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Updates from "expo-updates";
import Header from "components/Header";
import TitleText from "components/TitleText";
import { images } from "assets/images";
import { styles } from "./styles";
import { useFocusEffect } from "@react-navigation/native";

interface Props {
  route: any;
  navigation: any;
}

const AppAutoUpdateScreen: React.FC<Props> = () => {
  useFocusEffect(
    useCallback(() => {
      return () => {
        (async () => {
          alert("hello");
          await Updates.fetchUpdateAsync();
          alert("coming");
          await Updates.reloadAsync();
          alert("ending");
        })();
      };
    }, [])
  );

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
          <Image source={images.onboarding1} />
          <TitleText style={styles.updateOnboardingText}>
            Please wait...{"\n"}The app is about {"\n"}to update to latest{" "}
            {"\n"}Version.
          </TitleText>
          <View style={styles.updateBottomContent}></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default AppAutoUpdateScreen;
