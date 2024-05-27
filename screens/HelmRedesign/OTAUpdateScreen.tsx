import React, { useEffect } from "react";

import NetInfo from "@react-native-community/netinfo";
import * as Updates from "expo-updates";
import { fetchUpdateAsync, reloadAsync } from "expo-updates";
import { View } from "react-native";
import { ProgressBar } from "react-native-paper";

import Colors from "constants/Colors";
import SplashImage from "assets/svg/splash_image.svg";
import { useNavigation } from "@react-navigation/native";

export const OTAUpdateScreen = () => {
  const navigation = useNavigation<any>();
  const [progress, setProgress] = React.useState(0);

  const getUpdates = async () => {
    try {
      await fetchUpdateAsync();
      await reloadAsync();
    } catch (e) {
      console.log("Error", e);
    }
  };

  const checkAppUpdates = async () => {
    if (!__DEV__) {
      try {
        const { isAvailable } = await Updates.checkForUpdateAsync();

        if (isAvailable) {
          getUpdates();
        } else {
          navigation.replace("LoadingScreen");
        }
      } catch (error) {}
    } else {
      navigation.replace("LoadingScreen");
    }
  };

  useEffect(() => {
    const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
      if (!state.isConnected) {
        navigation.navigate("NetworkErrorScreen");
      }
    });

    const timer = setInterval(() => {
      if (progress <= 1) {
        setProgress((prevProgress) => prevProgress + 0.1);
      } else {
        clearInterval(timer);
        navigation.replace("LoadingScreen");
      }
    }, 1000);

    checkAppUpdates();

    return () => {
      clearInterval(timer);
      unsubscribeNetInfo();
    };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}>
      <View
        style={{
          height: "100%",
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
          position: "absolute",
          borderRadius: 30,
        }}
      >
        <SplashImage />
      </View>
      <View
        style={{ position: "absolute", bottom: "10%", alignSelf: "center" }}
      >
        <ProgressBar
          progress={progress}
          color={Colors.BottomGreen} // You can change the color as needed
          style={{
            width: 317,
            height: 10,
            borderRadius: 10,
            borderColor: "black",
          }}
        />
      </View>
    </View>
  );
}
