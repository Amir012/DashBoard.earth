import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "../../services/state";
import ActionCompleteFlowers from "../../assets/svg/ActionCompletedFlowers.svg";
import Button from "components/Button";
import Typography from "constants/Typography";
import { SafeAreaView } from "react-native-safe-area-context";

const ActionCompleted = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bodyContainer}>
        <View style={styles.body}>
          <Text style={styles.title}>
            {LanguageTranslation(
              "QUALITATIVE_ACTION_COMPLETION_TITLE",
              language
            )}
          </Text>
          <View style={styles.image}>
            <ActionCompleteFlowers />
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.completionTitle}>
              {LanguageTranslation("ACTION_COMPLETION_TITLE", language)}
            </Text>
          </View>
          <View style={styles.subtitleContainer}>
            <Text style={styles.subtitle}>
              {LanguageTranslation("ACTION_COMPLETION_SUBTITLE", language)}
            </Text>
          </View>
        </View>
      </View>
      <View style={{paddingBottom: 20}}>
        <Button
          onPress={() => {
            if (route?.params?.from === "ProgramsDetail") {
              navigation.navigate("ProgramsDetail", {
                trackId: route?.params?.trackId,
                ownerId: route?.params?.ownerId,
                trackItem: route?.params?.item,
              });
            } else {
              navigation.reset({
                index: 0,
                routes: [{ name: "CompostRoot" }],
            })
            }}}
          style={styles.button}
          labelStyle={styles.buttonLabel}
          type="primary"
          label={LanguageTranslation("TAKE_ANOTHER_ACTION", language)}
        />
      </View>
    </SafeAreaView>
  );
};

export default ActionCompleted;

const styles = StyleSheet.create({
  buttonLabel: { ...Typography.ButtonCopy, color: "#FFF" },
  button: { marginHorizontal: 26, backgroundColor: "#253837", marginTop: 20 },
  subtitle: { fontFamily: "gilroy-medium", fontSize: 16, fontWeight: "500", textAlign: 'center' },
  subtitleContainer: { paddingTop: 8 },
  completionTitle: {
    fontFamily: "gilroy-bold",
    fontSize: 24,
    fontWeight: "800",
    color: "#253837",
  },
  titleContainer: { paddingTop: 20 },
  image: { paddingTop: 10 },
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 32,
    fontWeight: "600",
    color: "#253837",
  },
  body: { justifyContent: "center", alignItems: "center" },
  bodyContainer: {
    flex: 1,
    paddingTop: 80,
    alignItems: "center",
    paddingHorizontal: 32,
  },
  container: { flex: 1, backgroundColor: "#FFF" },
});
