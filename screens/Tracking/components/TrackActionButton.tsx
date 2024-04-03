import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import SproutAction from "../../../assets/svg/SproutAction.svg";
import ArrowCircleRight from "../../../assets/svg/ArrowCircleRight.svg";

interface Props {
  titleText: string;
  sproutsCount: number;
  onPress: () => void;
}

const TrackActionButton = ({ titleText, sproutsCount, onPress }: Props) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
    >
      <View>
        <View>
          <Text
            style={styles.title}
          >
            {titleText}
          </Text>
        </View>
        <View style={styles.subtitleContainer}>
          <Text
            style={styles.subtitle}
          >
            {`+${sproutsCount}`}
          </Text>
          <SproutAction />
        </View>
      </View>
      <View>
        <ArrowCircleRight />
      </View>
    </TouchableOpacity>
  );
};

export default TrackActionButton;

const styles = StyleSheet.create({
  subtitle: {
    fontFamily: "gilroy-bold",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 18,
  },
  subtitleContainer: {
    flexDirection: "row",
    paddingTop: 2,
  },
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
  },
  container: {
    width: "100%",
    backgroundColor: "#01BEAA",
    paddingVertical: 13,
    paddingLeft: 32,
    paddingRight: 12,
    borderRadius: 100,
    flexDirection: "row",
    justifyContent: "space-between",
  },
})