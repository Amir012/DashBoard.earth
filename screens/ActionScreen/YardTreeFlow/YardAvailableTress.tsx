import React from "react";
import { TouchableOpacity, Text, View, FlatList } from "react-native";
import Cross from "assets/svg/crossX.svg";
import Colors from "constants/Colors";
import Button from "components/Button";
import { mdStyles, styles } from "../styles";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { default as ProgressImage } from "react-native-image-progress";
import Markdown from "react-native-markdown-display";
import { ActivityIndicator } from "react-native-paper";
import { LanguageTranslation } from "utils/LanguageData";

import { RootStackParamList } from "navigation/types";
import { StackScreenProps } from "@react-navigation/stack";

type Props = StackScreenProps<RootStackParamList, "YardAvailableTrees">;

const YardAvailableTrees: React.FC<Props> = ({ route }) => {
  const {
    choiceValue,
    questionId,
    label,
    clearSelection,
    species,
    onPress,
    setVisible,
  } = route.params;
  const language = useRecoilValue(LanguageData);

  const handleBack = () => {
    setVisible(false);
  };

  const choiceValuehandling = () => {
    if (choiceValue?.length > 0) {
      const result = choiceValue.find((item: any) => item.id === questionId);
      return result?.text;
    }
  };

  const handleSubmit = (item: any) => {
    setVisible(false);
    onPress(item);
  };

  const handleClearSelection = () => {
    clearSelection(questionId);
    setVisible(false);
  };

  return (
    <View style={styles.rightTreeContainer}>
      <TouchableOpacity style={styles.popupCrossIcon} onPress={handleBack}>
        <Cross />
      </TouchableOpacity>
      <Text style={styles.popupTitle} numberOfLines={2}>
        {label}
      </Text>
      {choiceValuehandling() && (
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 26,
            justifyContent: "space-between",
          }}
        >
          <Text style={[styles.selectedPopupTitle, { width: "43%" }]}>
            Selected Species:{`\n`}
            {`${choiceValuehandling()}`}
          </Text>
          <Button
            label={LanguageTranslation(
              "MULTIPLE_CHOICE_CLEAR_SELECTION",
              language
            )}
            style={styles.clearPopupBtn}
            onPress={handleClearSelection}
          />
        </View>
      )}
      <View style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}>
        <FlatList
          data={species}
          keyExtractor={(item) => item?.id}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              disabled={
                item?.image?.url && item?.localeStrings?.richDescription
                  ? true
                  : false
              }
              onPress={() => handleSubmit(item)}
              style={[
                styles.popupInfoContainer,
                {
                  backgroundColor:
                    index % 2 === 0
                      ? Colors.warmNeutralGround
                      : Colors.warmNaturalType,
                },
              ]}
            >
              {item?.image?.url ? (
                <ProgressImage
                  renderIndicator={() => (
                    <ActivityIndicator color={Colors.boldGreenGround} />
                  )}
                  style={styles.popupImg}
                  borderRadius={100}
                  source={{ uri: item?.image?.url }}
                />
              ) : null}
              <View style={styles.popupDataView}>
                <Text style={styles.popupDataTitle}>
                  {item?.localeStrings?.text}
                </Text>
                <Markdown style={mdStyles}>
                  {item?.localeStrings?.richDescription || ""}
                </Markdown>
                {item?.image?.url && item?.localeStrings?.richDescription ? (
                  <Button
                    label={LanguageTranslation("SELECT", language)}
                    style={styles.popupBtn}
                    onPress={() => handleSubmit(item)}
                  />
                ) : null}
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

export default YardAvailableTrees;
