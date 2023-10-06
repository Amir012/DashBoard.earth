import { useQuery } from "@apollo/client";
import Typography from "constants/Typography";
import { GET_USER_ACTION_COUNT } from "modules/Objects";
import React from "react";
import { Text, StyleSheet } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import Plant from "../assets/svg/PottedPlant.svg";
import { LanguageTranslation } from "utils/LanguageData";

const SproutsCounterHeader = () => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: getUserActionCount } = useQuery(GET_USER_ACTION_COUNT, {
    context: { clientName: 'customBE' },
    variables: { userId: loggedInUserId },
    fetchPolicy: "no-cache",
  });

  return (
    <>
      <Plant />
      <Text style={styles.counter}>
        {`${getUserActionCount?.userActions?.totalCount || 0} ${LanguageTranslation(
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
