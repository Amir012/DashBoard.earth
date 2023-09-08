import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Colors from "constants/Colors";
import { fetchUpdateAsync, reloadAsync } from "expo-updates";
import { ProgressBar } from "react-native-paper";
import SplashImage from "assets/svg/splash_image.svg";
import * as Updates from "expo-updates";

const AppAutoUpdateScreen = ({navigation}) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 1) {
        setProgress((prevProgress) => prevProgress + 0.1);
      } else {
        clearInterval(timer);
      }
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  const checkAppUpdates = async () => {
    if (!__DEV__) {
      try {
        const { isAvailable } = await Updates.checkForUpdateAsync();
        if (isAvailable) {
          getUpdates();
        } else {
          navigation.replace("Loading");
        }
      } catch (error) {}
    }
    else{
      navigation.replace("Loading");
    }
  };

  useEffect(() => {
    checkAppUpdates();
  }, []);

  const getUpdates = async () => {
    try {
      await fetchUpdateAsync();
      navigation.replace("Loading");
    } catch (e) {
      navigation.replace("Loading");
    }
  };
  return (
    <View style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}>
      <View
        style={{
          height: "100%",
          width: "100%",
          justifyContent:'center',
          alignItems:'center',
          position: "absolute",
          borderRadius: 30,
        }}
      >
        <SplashImage />
      </View>
      <View style={{ position: "absolute", bottom: "10%", start: "25%" }}>
        <ProgressBar
          progress={progress}
          color={Colors.BottomGreen} // You can change the color as needed
          style={{
            width: 200,
            height: 10,
            borderRadius: 10,
            borderColor: "black",
          }}
        />
      </View>
    </View>
  );
};

export default AppAutoUpdateScreen;

