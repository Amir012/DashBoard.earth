import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import BackArrow from "assets/svg/back-dark.svg";
import Colors from "constants/Colors";
import { styles } from "../styles";
import { Checkbox } from "react-native-paper";
import Button from "components/Button";
import Markdown from "react-native-markdown-display";
import Typography from "constants/Typography";

import { RootStackParamList } from "navigation/types";
import { StackScreenProps } from "@react-navigation/stack";

type Props = StackScreenProps<RootStackParamList, "CommitCareScreen">;

const CommitCareScreen: React.FC<Props> = ({ route }) => {
  const { commitToCareData, setVisible, onPressBack, onPress } = route.params;
  const [checked, setChecked] = useState(false);
  const handleSubmit = () => {
    onPress(commitToCareData);
    setVisible(false);
  };

  const handleDisabled = () => {
    let disabled = true;
    if (checked === true) {
      disabled = false;
    }
    return disabled;
  };

  return (
    <SafeAreaView style={styles.commitMain}>
      <ScrollView style={styles.commitScroll}>
        <TouchableOpacity
          onPress={() => {
            onPressBack(commitToCareData);
            setVisible(false);
          }}
          style={styles.commitBackButton}
        >
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.commitTitle}>{commitToCareData?.pageTitle}</Text>
        <View style={{ margin: 26 }}>
          <Markdown style={mdStyles}>
            {commitToCareData?.question?.localeStrings?.richDescription ??
              undefined}
          </Markdown>
        </View>
        <View style={styles.commitRowView}>
          <Checkbox.Android
            onPress={() => setChecked(!checked)}
            status={checked ? "checked" : "unchecked"}
          />
          <Text style={styles.commitAgreeText}>
            {commitToCareData?.question?.localeStrings?.label ||
              "Yes, I agree to the terms of care."}
          </Text>
        </View>
      </ScrollView>
      <Button
        disabled={handleDisabled()}
        style={styles.commitButton}
        label={commitToCareData?.pageCta || "Submit Order"}
        onPress={handleSubmit}
      />
    </SafeAreaView>
  );
};

export const mdStyles = StyleSheet.create({
  heading1: {
    ...Typography.Actiontitles,
    textTransform: "uppercase",
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading2: {
    ...Typography.Actiontitles,
    textTransform: "uppercase",
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  list_item: {
    color: "white",
  },
  bullet_list: {
    marginVertical: 10,
  },
  body: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
    marginHorizontal: 0,
  },
});

export default CommitCareScreen;
