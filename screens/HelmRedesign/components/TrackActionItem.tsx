import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import Colors from "constants/Colors";
import { Chip } from "components/Chip";
import StarIcon from "assets/svg/StarIcon.svg";
import { RightArrowVector } from "../images/RightArrowVector";

export function TrackActionItem({
  title,
  tickets,
  loading,
  onPress,
}: {
  title: string;
  tickets: number;
  loading: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.description}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Chip text={`+${tickets}`} icon={<StarIcon />} />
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
          <View style={{ flexDirection: "row" }}>
            <RightArrowVector />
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
    marginBottom: 10,
  },
  buttonBody: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
