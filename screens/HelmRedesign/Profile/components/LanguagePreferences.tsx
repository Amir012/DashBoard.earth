import React from "react";

import { StyleSheet, View, Text } from "react-native";
import { Button } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { LoggedInUserEmail, LoggedInUserId } from "services/state";
import EnglishFlag from "assets/svg/english.svg";
import SpanishFlag from "assets/svg/spenish.svg";
import { GreenCircle } from "../images/GreenCircle";

export function LanguagePreferences({
  onSave,
  language,
}: {
  onSave: () => void;
  language?: string | null;
}) {
  const { Segment } = useSegment();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);

  const handleEnglish = async () => {
    await AsyncStorage.setItem("Language", "en-us");
    analytics.track("language_selected_settings", {
      language_code: "en-us",
    });

    analytics.getPeople()?.set({
      language_code: "en-us",
    });

    if (loggedInUserId != null) {
      Segment?.cio?.identify(loggedInUserId, {
        language_code: "en-us",
        email: loggedInUserEmail,
      });

      Segment?.cio?.track(loggedInUserId, {
        name: "language_selected_settings",
        data: {
          language_code: "en-us",
        },
      });
    }

    onSave();
  };

  const handleSpanish = async () => {
    await AsyncStorage.setItem("Language", "es-mx");

    analytics.track("language_selected_settings", {
      language_code: "es-mx",
    });

    analytics.getPeople().set({
      language_code: "es-mx",
    });

    if (loggedInUserId != null) {
      Segment?.cio?.identify(loggedInUserId, {
        language_code: "es-mx",
        email: loggedInUserEmail,
      });

      Segment?.cio?.track(loggedInUserId, {
        name: "language_selected_settings",
        data: {
          language_code: "es-mx",
        },
      });
    }

    onSave();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Language Preferences</Text>
      <View>
        <View style={styles.buttonContainer}>
          <Button
            onPress={handleEnglish}
            labelStyle={styles.buttonLabel}
            contentStyle={styles.button}
            icon={() => <EnglishFlag />}
          >
            English
          </Button>
          {language === "en-us" && <GreenCircle />}
        </View>
        <View style={styles.buttonContainer}>
          <Button
            onPress={handleSpanish}
            labelStyle={styles.buttonLabel}
            contentStyle={styles.button}
            icon={() => <SpanishFlag />}
          >
            Español
          </Button>
          {language === "es-mx" && <GreenCircle />}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 31,
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 1,
    paddingBottom: 31,
  },
  title: {
    color: "#000",
    fontSize: 20,
    fontWeight: "900",
    fontFamily: "Gilroy-extrabold",
    lineHeight: 22,
  },
  buttonContainer: {
    backgroundColor: Colors.newGreenColor,
    width: 200,
    marginTop: 10,
    borderRadius: 15,
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 10,
  },
  button: {
    display: "flex",
    justifyContent: "flex-start",
  },
  buttonLabel: {
    color: "#FFF",
    fontFamily: "Gilroy-extrabold",
    textTransform: "uppercase",
    paddingLeft: 5,
  },
});
