import Typography from "constants/Typography";
import React, { useEffect } from "react";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Plant from "../assets/svg/PottedPlant.svg";
import Streak from "../assets/svg/Streak.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useSprouts } from "context/SproutsProvider";

const SproutsCounterHeader = ({ onPress }: { onPress: () => void }) => {
  const { sproutsCount, updateSprouts } = useSprouts();
  const language = useRecoilValue(LanguageData);

  const generateSproutString = (count: number) => {
    if (count === 0) {
      return `${count}`;
    } else if (count === 1) {
      return `1 ${LanguageTranslation("HOME_POINT_COUNTER_SINGLE", language)}`;
    } else {
      return `${count} ${LanguageTranslation("HOME_POINT_COUNTER_MULTIPLE", language)}`;
    }
  };

  useEffect(() => {
    updateSprouts();
  }, []);

  const getStreak = () => {
    return 1;
  }

  return (
    <TouchableOpacity style={{ flexDirection: 'row' }} onPress={onPress}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 23 }}>
        <Streak />
        <View style={{paddingLeft: 8}}>
          <Text style={styles.counter}>
            {getStreak()}
          </Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Plant />
        <View style={{paddingLeft: 8}}>
          <Text style={styles.counter}>
            {generateSproutString(sproutsCount)}
          </Text>
        </View>
      </View>

    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  counter: {
    justifyContent: "center",
    ...Typography.sprout_Text,
    alignSelf: 'center',
    marginHorizontal: 5,
  },
});

export default SproutsCounterHeader;
