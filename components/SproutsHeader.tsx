import Typography from "constants/Typography";
import React, { useEffect } from "react";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, LoggedInUserId, setDefaultTabKey } from "services/state";
import Plant from "../assets/svg/PottedPlant.svg";
import Streak from "../assets/svg/Streak.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useSprouts } from "context/SproutsProvider";
import { useNavigation } from "@react-navigation/native";
import { analyticsService } from "services/analytics";


const SproutsHeader = () => {
  const navigation = useNavigation();
  const { sproutsCount, currentStreak, updateSprouts } = useSprouts();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setDefaultTab = useSetRecoilState(setDefaultTabKey);
  const generateSproutString = (count: number) => {
    if (count === 0) {
      return `${count}`;
    } else if (count === 1) {
      return `1 ${LanguageTranslation("HOME_POINT_COUNTER_SINGLE", language)}`;
    } else {
      return `${count} ${LanguageTranslation("HOME_POINT_COUNTER_MULTIPLE", language)}`;
    }
  };

  const handleSprouts = () => {
    analyticsService.track({
      event: "clicked_sprouts",
      userId: loggedInUserId,
    });
    setDefaultTab(true);
    navigation.navigate("Reward");
  };
  
  const handleStreak=()=>{
    analyticsService.track({
      event: "clicked_streaks",
      userId: loggedInUserId,
    });
    setDefaultTab(true);
    navigation.navigate("Reward");
  }

  useEffect(() => {
    updateSprouts();
  }, []);

  return (
    <View style={styles.container} >
      {
        currentStreak ? <TouchableOpacity style={styles.streak} onPress={handleStreak}>
          <Streak />
          <View style={{ paddingLeft: 8 }}>
            <Text style={styles.counterText}>
              {`${currentStreak} ${LanguageTranslation("MVP_STREAK_COUNTER", language)}`}
            </Text>
          </View>
        </TouchableOpacity> : null
      }
      <TouchableOpacity style={styles.counter} onPress={handleSprouts}>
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
    marginRight:10,
  },
  counterText: {
    justifyContent: "center",
    ...Typography.sprout_Text,
    alignSelf: 'center',
    marginHorizontal: 5,
  },
});

export default SproutsHeader;
