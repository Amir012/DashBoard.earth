import { useQuery } from "@apollo/client";
import Typography from "constants/Typography";
import { GET_USER_ACTION_COUNT } from "modules/Objects";
import React from "react";
import { Text, StyleSheet } from "react-native";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";
import Plant from "../assets/svg/PottedPlant.svg";

const generateSproutString = (count: number) => {
  if (count === 1) {
    return "1 sprout";
  } else {
    return `${count} sprouts`;
  }
};

const SproutsCounterHeader = () => {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: getUserActionCount } = useQuery(GET_USER_ACTION_COUNT, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "no-cache",
  });

  return (
    <>
      <Plant />
      <Text
        style={styles.counter}
      >
        {generateSproutString(getUserActionCount?.getUserActionCount || 0)}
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
