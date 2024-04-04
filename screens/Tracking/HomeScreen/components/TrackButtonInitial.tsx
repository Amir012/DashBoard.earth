import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import Colors from "constants/Colors";
import ArrowCircleRight from "../../../../assets/svg/ArrowCircleRight.svg";
import SproutAction from "../../../../assets/svg/SproutAction.svg";

interface Props {
  titleText: string;
  sproutsCount: number;
  loading: boolean;
  onPress: () => void;
}

const TrackButtonInitial = ({
  titleText,
  sproutsCount,
  loading = false,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <View>
          <Text style={styles.title}>{titleText}</Text>
        </View>
        <View style={styles.subtitleContainer}>
          <Text style={styles.subtitle}>{`+${sproutsCount}`}</Text>
          <SproutAction />
        </View>
      </View>
      <View style={{justifyContent: 'center'}}>
        {loading ? (
          <ActivityIndicator
            color={Colors.boldGreenGround}
            size="small"
            style={{ flex: 1 }}
          />
        ) : (
          <ArrowCircleRight />
        )}
      </View>
    </TouchableOpacity>
  );
};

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
    alignItems: 'center',
  },
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
  },
  container: {
    width: "100%",
    backgroundColor: "#6CC9BF",
    paddingVertical: 13,
    paddingLeft: 32,
    paddingRight: 12,
    borderRadius: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center',
  },
});

export default TrackButtonInitial;
