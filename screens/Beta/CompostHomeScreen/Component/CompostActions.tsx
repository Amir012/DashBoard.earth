import React from "react";
import { View, StyleSheet, ImageBackground, Text } from "react-native";
import CompostAction from "./CompostAction";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
interface Props {
  onPressCompostAction: () => void;
  onPressEWasteAction: () => void;
  titleCompostText: string;
  descriptionCompostText: string;
  titleEWasteText: string;
  descriptionEWasteText: string;
  compostComplete?: boolean;
  EWasteComplete?: boolean;
  CompostActionHeading?:string;
}

const CompostActions: React.FC<Props> = ({
  onPressCompostAction,
  onPressEWasteAction,
  titleCompostText,
  descriptionCompostText,
  titleEWasteText,
  descriptionEWasteText,
  compostComplete,
  EWasteComplete,
  CompostActionHeading,
}) => {
  const isScreenHeightLessThan700 = useScreenHeight();
  return (
            <View style={{ height: "100%" }}>
                  <Text
                    style={
                      isScreenHeightLessThan700
                        ? styles.featuredforsmallDevice
                        : styles.featured
                    }
                  >
                    {CompostActionHeading}
                  </Text>
    <View style={styles.container}>
      {compostComplete ? (
        <ImageBackground
          source={require("../../../../assets/images/PostCompostCircle.png")}
          style={styles.circleImage}
        />
      ) : (
        <CompostAction
          onPressAction={onPressCompostAction}
          titleText={titleCompostText}
          descriptionText={descriptionCompostText}
        />
      )}
      {EWasteComplete ? (
        <ImageBackground
          source={require("../../../../assets/images/PostEWaste.png")}
          style={styles.circleImage}
        />
      ) : (
        <CompostAction
          onPressAction={onPressEWasteAction}
          titleText={titleEWasteText}
          descriptionText={descriptionEWasteText}
        />
      )}
    </View>
    </View>
  );
};

export default CompostActions;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 20,
    width: "100%",
    marginTop: 28,
    justifyContent: "space-between",
  },
  circleImage: { opacity: 0.5, height: 158, width: 158 },
  featuredforsmallDevice:{
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    color: Colors.primaryGround900,
    textAlign: "center",
    ...Typography.gilroysemi_24_line28,
  },
  featured: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    color: Colors.primaryGround900,
    textAlign: "center",
    ...Typography.gilroy_semibold28,
  },
});
