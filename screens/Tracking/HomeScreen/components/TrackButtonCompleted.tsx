import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import CheckboxCircle from "../../../../assets/svg/CheckboxCircle.svg";
import Colors from "constants/Colors";
import SproutAction from "../../../../assets/svg/SproutAction.svg";

interface Props {
  titleText: string;
  subTitleText?: string;
  sproutsCount: number;
  loading: boolean;
  onPress: () => void;
}

const TrackButtonCompleted = ({
  titleText,
  subTitleText,
  sproutsCount,
  loading = false,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.description}>
        <View>
          <Text style={styles.title} numberOfLines={3}>
            {titleText}
          </Text>
          {subTitleText && <Text style={styles.subTitle} numberOfLines={2}>
            {subTitleText}
          </Text>}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={{
                fontFamily: "gilroy-bold",
                fontSize: 14,
                fontWeight: "700",
                lineHeight: 18,
            }}>{`+${sproutsCount}`}</Text>
            <SproutAction />
          </View>
        </View>
      </View>
      <View style={styles.options}>
        {loading ? (
          <ActivityIndicator
            color={Colors.boldGreenGround}
            size="small"
            style={{ flex: 1 }}
          />
        ) : (
          <CheckboxCircle />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  option: {
    alignItems: "center",
  },
  options: {
    width: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    width: "100%",
    borderRadius: 100,
    flexDirection: "row",
    borderWidth: 2,
    borderColor: "#01BEAA",
    marginHorizontal: 1,
    paddingVertical: 13,
    paddingRight: 12,
    paddingLeft: 32,
    borderStyle: "dashed",
  },
  subTitle: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    fontFamily: "gilroy-medium",
    color: "#253837",
  },
  description: {
    flex: 1,
    justifyContent: "center",
    paddingLeft: 9,
  },
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
    color: "#253837",
  },
  buttonBody: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default TrackButtonCompleted;
