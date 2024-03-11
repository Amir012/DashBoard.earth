import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Typography from "constants/Typography";
interface OhmActionSectionProps {
  stepNameText?: string;
  titleText?: string;
  bodyText?: string;
  actionText?: string;
  onActionPress?: () => void;
  ImageSource: any;
  ImageTextStyle?:any;
}

const OhmActionSection = ({
  stepNameText,
  titleText,
  bodyText,
  actionText,
  ImageSource,
  onActionPress,
  ImageTextStyle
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
          <View style={ImageTextStyle?styles.bodayContainer2:styles.bodyContainer}>
            <Text style={styles.body}>{bodyText}</Text>
          </View>
        </View>
        {ImageSource && (
          <View
            style={styles.imageContainer}
          >
            <Image source={ImageSource} resizeMode="center" style={{height:218,width:108}} />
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
    ...Typography.gilorysemi_14_line16,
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
    ...Typography.Invite_text,
    paddingBottom: 12,
  },
  bodayContainer2:{
    paddingTop: 10,
    width:161,
    flex:1
  },
  bodyContainer: {
    paddingTop: 10,
  },
  title: {
    color: "#253837",
    ...Typography.giloryBold_18_line21
  },
  titleContainer: {
    paddingTop: 6,
  },
  stepName: {
    color: "#253837",
    ...Typography.gilorysemi_14_line16,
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
