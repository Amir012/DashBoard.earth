import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import OptionCircle from "../../../../assets/svg/OptionCircle.svg";
import Colors from "constants/Colors";
import SproutAction from "../../../../assets/svg/SproutAction.svg";
import Typography from "constants/Typography";

interface Props {
  titleText: string;
  sproutsCount?: number;
  loading: boolean;
  onYesSelected: () => void;
  onNoSelected: () => void;
  Yes?: string;
  No?: string;
}

const TrackButtonOptions = ({
  titleText,
  sproutsCount,
  loading,
  onYesSelected,
  onNoSelected,
  Yes,
  No
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.description}>
        <View>
          <Text style={styles.title} numberOfLines={2}>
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
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity onPress={onYesSelected} style={styles.option}>
              <OptionCircle/>
              <Text style={styles.ConditionText}>{Yes}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onNoSelected} style={styles.optionRight}>
              <OptionCircle />
              <Text style={styles.ConditionText}>{No}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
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
  ConditionText:{
    color:Colors.primaryGround900,
    ...Typography.gilorybold_14_line18,
  },
  option: {
    alignItems: "center",
    marginRight:10,
  },
  optionRight: {
    alignItems: "center",
    paddingLeft: 6
  },
  options: {
    width:"30%",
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

export default TrackButtonOptions;
