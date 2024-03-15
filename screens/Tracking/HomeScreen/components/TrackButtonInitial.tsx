import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import CheckboxCircle from "../../../../assets/svg/CheckboxCircle.svg";

interface Props {
  titleText: string;
  subTitleText: string;
  loading: boolean;
  onPress: () => void;
}

const TrackButtonInitial = ({
  titleText,
  subTitleText,
  loading = false,
  onPress,
}: Props) => {
  return (
    <LinearGradient
      style={{
        height: 63,
        width: "100%",
        borderRadius: 8,
        flexDirection: "row",
      }}
      start={{ x: 0, y: 0 }}
      colors={["#89c6b4", "#a3dbf4"]}
      end={{ x: 1, y: 0 }}
    >
      <TouchableOpacity
        onPress={onPress}
        style={styles.buttonBody}
        disabled={loading && true}
      >
        <View style={styles.description}>
          <View>
            <Text style={styles.title} numberOfLines={3}>
              {titleText}
            </Text>
            <Text style={styles.subTitle} numberOfLines={2}>
              {subTitleText}
            </Text>
          </View>
        </View>
        <View style={styles.rightAction}>
          <View style={styles.arrow}>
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
        </View>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 50,
  },
  rightAction: {
    padding: 12,
    width: 50,
    justifyContent: "center",
  },
  subTitle: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    fontFamily: "gilroy-medium",
    color: "#253837",
  },
  description: {
    justifyContent: "center",
    paddingLeft: 12,
    flex: 1,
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

export default TrackButtonInitial;
