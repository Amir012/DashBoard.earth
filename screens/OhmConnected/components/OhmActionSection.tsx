import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

interface OhmActionSectionProps {
  stepNameText?: string;
  titleText?: string;
  bodyText?: string;
  actionText?: string;
  onActionPress?: () => void;
  ImageSource: any;
}

const OhmActionSection = ({
  stepNameText,
  titleText,
  bodyText,
  actionText,
  ImageSource,
  onActionPress,
}: OhmActionSectionProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.sectionContent}>
        <View style={styles.sectionLeft}>
          <View style={styles.stepNameContainer}>
            <Text style={styles.stepName}>{stepNameText}</Text>
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{titleText}</Text>
          </View>
          <View style={styles.bodyContainer}>
            <Text style={styles.body}>{bodyText}</Text>
          </View>
        </View>
        {ImageSource && (
          <View
            style={styles.imageContainer}
          >
            <Image source={ImageSource} style={{height:218,width:108}} />
          </View>
        )}
      </View>
      {actionText ? (
        <TouchableOpacity style={styles.actionContainer} onPress={onActionPress}>
          <LinearGradient
            style={styles.actionGradient}
            start={{ x: 0, y: 0 }}
            colors={["#89c6b4", "#a3dbf4"]}
            end={{ x: 1, y: 0 }}
          >
            <Text
              style={styles.actionDescription}
            >
              {actionText}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      ) : (
        <View
          style={styles.bottomContainer}
        />
      )}
    </View>
  );
};

export default OhmActionSection;

const styles = StyleSheet.create({
  bottomContainer: {
    width: "100%",
    paddingVertical: 4,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: "#EEEFEF",
  },
  actionDescription: {
    color: "#253837",
    fontFamily: "gilroy-semibold",
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 16,
    textDecorationLine: "underline",
  },
  actionGradient: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  actionContainer: {
    width: "100%",
  },
  imageContainer: {
    width: 110,
    paddingVertical: 22,
    alignItems: "center",
  },
  body: {
    color: "#253837",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 16,
    fontFamily: "gilroy-medium",
    paddingBottom: 12,
  },
  bodyContainer: {
    paddingTop: 10,
  },
  title: {
    color: "#253837",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 21,
    fontFamily: "gilroy-bold",
  },
  titleContainer: {
    paddingTop: 6,
  },
  stepName: {
    color: "#253837",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 16,
    fontFamily: "gilroy-semibold",
  },
  stepNameContainer: {
    paddingTop: 12,
  },
  sectionLeft: {
    flex: 1,
  },
  sectionContent: {
    width: "100%",
    backgroundColor: "#EEEFEF",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
  },
  container: {
    width: "100%",
  },
});
