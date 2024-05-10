import React from "react";

import { StyleSheet, View, Text } from "react-native";
import { Button } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { LoggedInUserEmail, LoggedInUserId } from "services/state";

export function LanguagePreferences({ onSave }: { onSave: () => void }) {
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
      <View style={styles.languageContainer}>
        <View style={styles.language}>
          <Button onPress={handleEnglish}>English</Button>
        </View>
        <View style={styles.language}>
          <Button onPress={handleSpanish}>Spanish</Button>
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
});
