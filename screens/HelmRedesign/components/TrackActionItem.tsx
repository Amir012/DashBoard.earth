import React from "react";

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import StarIcon from "assets/svg/StarIcon.svg";
import { Chip } from "components/Chip";
import Colors from "constants/Colors";
import CheckedCheckMark from "../images/CheckedCheckMark.svg";
import CheckMark from "../images/EmptyCheckMark.svg";
import { RightArrowVector } from "../images/RightArrowVector";

function ActionCompletedMark({
  actionCompleted,
  onBoardingCompleted,
}: {
  actionCompleted: boolean;
  onBoardingCompleted: boolean;
}) {
  if (actionCompleted) {
    return <CheckedCheckMark />;
  }
  if (onBoardingCompleted) {
    return <CheckMark />;
  }
  return <RightArrowVector />;
}

export function TrackActionItem({
  title,
  tickets,
  onPress,
  actionCompleted,
  onBoardingCompleted,
}: {
  title: string;
  tickets: number;
  onPress: () => Promise<void>;
  actionCompleted: boolean;
  onBoardingCompleted: boolean;
}) {
  const [loading, setLoading] = React.useState(false);

  const handleOnPress = async () => {
    setLoading(true);
    await onPress();
    setLoading(false);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handleOnPress}
      disabled={actionCompleted || loading}
    >
      <View style={styles.description}>
        <Text
          style={[styles.title, actionCompleted ? styles.titleCompleted : {}]}
          numberOfLines={2}
        >
          {title}
        </Text>
        {!actionCompleted && !loading && (
          <View style={{ flexDirection: "row", marginTop: 10 }}>
            <Chip text={`+${tickets}`} icon={<StarIcon />} />
          </View>
        )}
      </View>
      <View style={styles.options}>
        {loading ? (
          <ActivityIndicator
            color={Colors.boldGreenGround}
            size="small"
            style={{ flex: 1 }}
          />
        ) : (
          <View style={{ flexDirection: "row" }}>
            <ActionCompletedMark
              actionCompleted={actionCompleted}
              onBoardingCompleted={onBoardingCompleted}
            />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 21,
    backgroundColor: "white",
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 10,
  },
  options: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  description: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 16,
    fontWeight: "700",
    color: "black",
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: Colors.mediumGray,
  },
  buttonBody: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
