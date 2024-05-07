import Typography from "constants/Typography";
import React, { useEffect } from "react";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import Plant from "../assets/svg/PottedPlant.svg";
import Streak from "../assets/svg/Streak.svg";
import { useSprouts } from "context/SproutsProvider";
interface props{
  SingleSproutCount?:String;
  MultipleSproutCount?:String;
  StreakCount?:String;
  OnpresStreak?:()=>void;
  OnpressSprout?:()=>void;
}

const SproutsHeader:React.FC<props> = ({SingleSproutCount,MultipleSproutCount,StreakCount,OnpresStreak,OnpressSprout}) => {
  const { sproutsCount, currentStreak, updateSprouts } = useSprouts();
  const generateSproutString = (count: number) => {
    if (count === 0) {
      return `${count}`;
    } else if (count === 1) {
      return `1 ${SingleSproutCount}`;
    } else {
      return `${count} ${MultipleSproutCount}`;
    }
  };

  useEffect(() => {
    updateSprouts();
  }, []);

  return (
    <View style={styles.container} >
      {
        currentStreak ? <TouchableOpacity style={styles.streak} onPress={OnpresStreak}>
          <Streak />
          <View style={{ paddingLeft: 8 }}>
            <Text style={styles.counterText}>
              {`${currentStreak} ${StreakCount}`}
            </Text>
          </View>
        </TouchableOpacity> : null
      }
      <TouchableOpacity style={styles.counter} onPress={OnpressSprout}>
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
