import React from "react";
import { View } from "react-native";
import { AppState } from "react-native";
import { ProgressBar } from "react-native-paper";
import SplashImage from "../assets/svg/splash_image.svg";
import * as Updates from "expo-updates";
import "./storybook.requires";
import { loadFonts, useFonts } from "../utils/resources";
import { fetchUpdateAsync, reloadAsync } from "expo-updates";
import { ActivityIndicator } from "react-native-paper";
import Colors from "../constants/Colors";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { view } from './storybook.requires';


loadFonts();

const StorybookUIRoot = view.getStorybookUI({
  storage: {
    getItem: AsyncStorage.getItem,
    setItem: AsyncStorage.setItem,
  },
});

const Storybook = () => {
  const [update, IsUpdate] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (AppState.currentState === "active") {
      checkAppUpdates();
    }
    AppState.addEventListener("change", (nextAppState) => {
      checkAppUpdates();
    });
  }, []);

  React.useEffect(() => {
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
          IsUpdate(true);
          getUpdates();
        }
      } catch (error) {}
    }
  };

  const getUpdates = async () => {
    try {
      await new Promise((resollve, reject) => {
        fetchUpdateAsync()
          .then((resp) => {
            reloadAsync();
          })
          .catch((e) => {
            reject(e);
          });
      });
    } catch (e) {
      alert(JSON.stringify(e.message));
      await reloadAsync();
    }
  };

  const loaded = useFonts();

  if (!loaded || update) {
    if(update){
      return (
        <View style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}>
        <View
          style={{
            height: "100%",
            width: "100%",
            justifyContent: 'center',
            alignItems: 'center',
            position: "absolute",
            borderRadius: 30,
          }}
        >
          <SplashImage />
        </View>
        <View style={{ position: "absolute", bottom: "10%", alignSelf: 'center' }}>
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
      )
    }
    return (
      <ActivityIndicator
        style={{ width: "100%", marginTop: 100, position: "absolute" }}
        color={"black"}
        size="small"
      />
    );
  }

  return <StorybookUIRoot />;
};

export default Storybook;
