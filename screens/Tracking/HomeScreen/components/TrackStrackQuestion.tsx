import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import OptionCircle from "../../../../assets/svg/OptionCircle.svg";

interface Props {
  titleText: string;
  subTitleText: string;
  onYesSelected: () => void;
  onNoSelected: () => void;
}

const TrackStrackQuestion = ({
  titleText,
  subTitleText,
  onYesSelected,
  onNoSelected,
}: Props) => {
  return (
    <View style={styles.optionButton}>
      <View style={styles.buttonBody}>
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
        <View
          style={styles.options}
        >
          <TouchableOpacity onPress={onYesSelected} style={styles.option}>
            <OptionCircle />
            <Text>Yes</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onNoSelected} style={styles.option}>
            <OptionCircle />
            <Text>No</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  option: {
    alignItems: 'center',
  },
  options: {
    width: 88,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  optionButton: {
    height: 78,
    width: "99.5%",
    borderRadius: 8,
    flexDirection: "row",
    borderWidth: 3,
    borderColor: "#8DC9BC",
    marginHorizontal: 1,
    padding: 12,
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

export default TrackStrackQuestion;
