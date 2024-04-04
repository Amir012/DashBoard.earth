import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import PlusCircle from "../../../../assets/svg/PlusCircle.svg";
import Colors from "constants/Colors";
import SproutAction from "../../../../assets/svg/SproutAction.svg";

interface Props {
  titleText: string;
  sproutsCount: number;
  loading: boolean;
  onPress: () => void;
}

const TrackButtonNonRecurring = ({
  titleText,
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
          {sproutsCount !== undefined && (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{
                  fontFamily: "gilroy-bold",
                  fontSize: 14,
                  fontWeight: "700",
                  lineHeight: 18,
                }}
              >{`+${sproutsCount}`}</Text>
              <SproutAction />
            </View>
          )}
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
          <PlusCircle />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#8DC9BC",
    marginHorizontal: 1,
    borderRadius: 100,
    paddingVertical: 13,
    paddingLeft: 32,
    paddingRight: 12,
  },
  option: {
    alignItems: "center",
  },
  options: {
    width: 40,
    flexDirection: "row",
    justifyContent: "space-between",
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
});

export default TrackButtonNonRecurring;
