import Typography from "constants/Typography";
import React, { useEffect } from "react";
import { Text, StyleSheet } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Plant from "../assets/svg/PottedPlant.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useSprouts } from "context/SproutsProvider";

const SproutsCounterHeader = () => {
  const { sproutsCount, updateSprouts } = useSprouts();
  const language = useRecoilValue(LanguageData);

  useEffect(() => {
    updateSprouts();
  }, []);

  return (
    <>
      <Plant />
      <Text style={styles.counter}>
        {`${sproutsCount} ${LanguageTranslation(
          "REWARDS_POINT_COUNTER_1",
          language
        )}`}
      </Text>
    </>
  );
};

const styles = StyleSheet.create({
  counter: {
    justifyContent: "center",
    ...Typography.sprout_Text,
    marginHorizontal: 5,
  },
});

export default SproutsCounterHeader;
