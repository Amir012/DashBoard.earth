import Typography from "constants/Typography";
import React, { useEffect } from "react";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Plant from "../assets/svg/PottedPlant.svg";
import Streak from "../assets/svg/Streak.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useSprouts } from "context/SproutsProvider";
import { useRoute } from "@react-navigation/native";


const SproutsHeader = ({ onPress,onPressStreak }: { onPress: () => void, onPressStreak:()=>void }) => {
  const route = useRoute();
  const { sproutsCount, currentStreak, updateSprouts } = useSprouts();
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

  return (
    <View style={styles.container} >
      {
        currentStreak ? <TouchableOpacity  disabled={route.name === "Reward"} style={styles.streak} onPress={onPressStreak}>
          <Streak />
          <View style={{ paddingLeft: 8 }}>
            <Text style={styles.counterText}>
              {`${currentStreak} ${LanguageTranslation("MVP_STREAK_COUNTER", language)}`}
            </Text>
          </View>
        </TouchableOpacity> : null
      }
      <TouchableOpacity disabled={route.name === "Reward"} style={styles.counter} onPress={onPress}>
        <Plant />
        <View style={styles.value}>
          <Text style={styles.counterText}>
            {generateSproutString(sproutsCount)}
          </Text>
        </View>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', },
  value: { paddingLeft: 8, },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 23,
  },
  counterText: {
    justifyContent: "center",
    ...Typography.sprout_Text,
    alignSelf: 'center',
    marginHorizontal: 5,
  },
});

export default SproutsHeader;
