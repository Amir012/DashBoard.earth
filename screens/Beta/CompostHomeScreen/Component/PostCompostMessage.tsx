import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  ImageBackground,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

const PostCompostMessage = ({}) => {
  const language = useRecoilValue(LanguageData);
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spinAnimation = Animated.timing(spinValue, {
      toValue: 1,
      duration: 50000,
      easing: Easing.linear,
      useNativeDriver: true,
    });

    Animated.loop(spinAnimation).start();

    return () => {
      spinAnimation.stop();
    };
  }, [spinValue]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={styles.headerText}
        >
          {LanguageTranslation("HOME_HEADER_AFTER_LOGGING", language)}
        </Text>
      </View>
      <View style={styles.animationContainer}>
        <View style={styles.animation}>
          <View style={styles.circle}>
            <Animated.View
              style={[
                { position: "absolute" },
                {
                  transform: [
                    {
                      rotate: spinValue.interpolate({
                        inputRange: [0, 1],
                        outputRange: ["0deg", "360deg"],
                      }),
                    },
                  ],
                },
              ]}
            >
              <ImageBackground
                source={require("../../../../assets/images/PostCompostActionCircle.png")}
                style={styles.circleImage}
              />
            </Animated.View>
          </View>
          <View
            style={styles.circleMessage}
          >
            <Text
              style={styles.circleMessageText}
            >
              {LanguageTranslation("HOME_BUTTON_AFTER_LOGGING", language)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { justifyContent: "center", alignItems: "center" },
  header: {
    paddingTop: 42,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    paddingBottom: 23,
  },
  headerText: {
    textAlign: "center",
    paddingVertical: 20,
    alignSelf: "center",
    color: Colors.primaryGround900,
    ...Typography.gilroy_semibold28,
  },
  animationContainer: { paddingTop: 23, paddingBottom: 40 },
  animation: { justifyContent: "center", alignItems: "center" },
  circle: { height: 233, width: 233 },
  circleImage: { opacity: 0.5, height: 233, width: 233 },
  circleMessage: {
    flex: 1,
    position: "absolute",
    paddingHorizontal: 30,
  },
  circleMessageText: {
    fontSize: 16,
    fontFamily: "gilroy-medium",
    fontWeight: "700",
    lineHeight: 20,
    color: "#929C9B",
    textAlign: "center",
  },
});

export default PostCompostMessage;
